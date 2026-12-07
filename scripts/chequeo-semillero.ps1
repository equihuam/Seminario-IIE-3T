# PowerShell 7.5 o posterior, en Windows con la misma cuenta que cifró el token.
param(
    [Parameter(Mandatory)][string]$StateDirectory,
    [Parameter(Mandatory)][string]$PublicConfig,
    [switch]$Initialize,
    [DateTimeOffset]$KnownThrough,
    [string]$Acknowledge
)

$ErrorActionPreference = 'Stop'
$hasKnownThrough = $PSBoundParameters.ContainsKey('KnownThrough')
if ($Initialize -and $Acknowledge) {
    throw 'La inicialización no admite confirmaciones previas.'
}
$statePath = Join-Path $StateDirectory 'marca.json'
$tokenPath = Join-Path $StateDirectory 'token.dpapi'
$lockPath = Join-Path $StateDirectory 'chequeo.lock'
$lock = [System.IO.File]::Open($lockPath, 'OpenOrCreate', 'Write', 'None')
try {
    $hasState = Test-Path -LiteralPath $statePath
    if ($Initialize -eq $hasState) {
        throw 'La tarea requiere iniciar una sola vez su marca de lectura.'
    }

    $state = @{}
    if ($hasState) {
        $state = Get-Content -LiteralPath $statePath -Raw | ConvertFrom-Json -AsHashtable -DateKind String
    }
    if ($Acknowledge) {
        if ($state.pendiente.hasta -ne $Acknowledge) { throw 'El corte no coincide con el correo pendiente.' }
        $state = @{ hasta = $Acknowledge }
        $result = @{ nuevas = 0; hasta = $Acknowledge }
    } elseif ($state.pendiente) {
        if ($hasKnownThrough -and $KnownThrough -ge [DateTimeOffset]$state.pendiente.hasta) {
            throw 'Existe un aviso pendiente. Concilie su cobertura con el correo compartido y confirme el corte pendiente antes de continuar.'
        }
        $state.pendiente | ConvertTo-Json -Compress
        return
    } else {
        $config = Get-Content -LiteralPath $PublicConfig -Raw | ConvertFrom-Json
        $hostUri = [Uri]$config.supabaseUrl
        if ($hostUri.Scheme -ne 'https' -or $hostUri.Host -ne 'owqoinfndqzqwiiiexks.supabase.co') {
            throw 'Configuración inesperada de Supabase.'
        }
        $since = $state.hasta
        if ($hasKnownThrough -and (-not $since -or $KnownThrough -gt [DateTimeOffset]$since)) {
            $since = $KnownThrough.ToUniversalTime().ToString('o')
        }
        $secureToken = (Get-Content -LiteralPath $tokenPath -Raw).Trim() | ConvertTo-SecureString
        $token = [System.Net.NetworkCredential]::new('', $secureToken).Password
        try {
            $response = Invoke-RestMethod -Method Post -TimeoutSec 30 `
                -Uri ([Uri]::new($hostUri, '/rest/v1/rpc/semillero_recuento_diario')) `
                -Headers @{ apikey = $config.publishableKey } -ContentType 'application/json' `
                -Body (@{ p_token = $token; p_since = $since } | ConvertTo-Json -Compress)
        } catch {
            throw 'No se pudo consultar el recuento autorizado de Supabase.'
        }
        $rows = @($response)
        if ($rows.Count -ne 1 -or $rows[0].nuevas -isnot [ValueType] -or $rows[0].nuevas -lt 0) {
            throw 'Respuesta inesperada del recuento de Supabase.'
        }
        $through = ([DateTimeOffset]$rows[0].hasta).ToUniversalTime()
        if ($since -and $through -lt [DateTimeOffset]$since) {
            throw 'Supabase devolvió una marca anterior a la última consulta.'
        }
        $result = @{ nuevas = [long]$rows[0].nuevas; hasta = $through.ToString('o') }
        $state = if ($result.nuevas -gt 0) { @{ hasta = $since; pendiente = $result } } else { @{ hasta = $result.hasta } }
    }

    $temp = Join-Path $StateDirectory ('marca-' + [Guid]::NewGuid() + '.tmp')
    try {
        $state | ConvertTo-Json -Depth 3 -Compress | Set-Content -LiteralPath $temp -Encoding utf8
        [System.IO.File]::Move($temp, $statePath, $true)
    } finally {
        if (Test-Path -LiteralPath $temp) { Remove-Item -LiteralPath $temp }
    }
    $result | ConvertTo-Json -Compress
} finally {
    $lock.Dispose()
}
