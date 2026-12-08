# Publicación continua del Tablero

Proyecto Netlify: `dash-seminario-iie`. Producción: rama `main`.

Usar base `/` y **Package directory `apps/pwa`** en Netlify. Este directorio
contiene la configuración propia del Tablero; sus rutas son relativas a la
raíz. El `netlify.toml` raíz sigue perteneciendo al blog `seminario-iie`.
No declarar `base` en ninguno de los dos TOML: se usa la raíz predeterminada.
El panel del blog también debe tener Base directory vacío; una ruta histórica
como `blog\_site` deja de estar enmascarada al retirar la base del TOML.

Cada despliegue prepara `.netlify/pwa-public` desde la salida revisada y
versionada `blog/_site/app/`. Copia únicamente la lista pública del generador,
reescribe enlaces al blog y crea la entrada al Tablero y sus cabeceras.
No usa la copia histórica `apps/_pwa-control-clase` ni requiere Drop.
El destino debe estar vacío y no debe conservarse como caché de compilación.

Antes de enviar cambios de la aplicación, ejecutar `scripts/site.py check`
e incorporar las fuentes y la salida del blog. Netlify no ejecuta Quarto ni R;
Python solo prepara los archivos públicos. En producción, las presentaciones
enlazadas deben existir en el blog canónico con la misma huella. Cuando cambien,
esperar su publicación antes de reintentar la PWA.

En un Deploy Preview (`CONTEXT=deploy-preview`), el paquete incluye las copias
de `blog/_site/presentaciones/` enlazadas desde la agenda del PR. Los botones de
descarga apuntan a la propia vista previa. Para reproducir el empaquetado en
PowerShell, ejecutar `$env:CONTEXT = 'deploy-preview'` y
`python scripts/prepare_netlify_pilot.py .netlify/pwa-preview` desde la raíz,
con un directorio de destino vacío. Al terminar, restablecer la variable.


Tras integrar el PR, verificar que `/` abre `/app/`, los enlaces al blog usan
su dominio, y revisar agenda, manifiesto, service worker y actualización de
una instalación existente. Usar el preview del PR antes de integrar a `main`.
