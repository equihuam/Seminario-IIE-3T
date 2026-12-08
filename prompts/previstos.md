# Prompts previstos

## PP-SEM-001 — Revisar nuevas semillas y avisar al equipo

Previsto por Miguel el 30 de noviembre de 2026, con asistencia de Codex. Puede invocarlo Miguel u Octavio con «Ejecuta PP-SEM-001». Aplica P-ME-204 y P-ME-205.

> Revisa de forma manual las semillas nuevas del proyecto «seminario-iie» en Supabase. Utiliza el acceso de coordinación ya autorizado y ejecuta solo una consulta de lectura. Busca el último correo con asunto exacto «[Semillero IIE-3T] Nuevas semillas» enviado entre Miguel y Octavio. Usa el mayor corte UTC que ambos hayan recibido. Si es la primera ejecución y no hay un corte registrado, consulta las 24 horas anteriores e indica ese alcance en el correo. Cuenta una vez por semilla, en su primera versión. Si el resultado es cero, termina sin enviar correo. Si es positivo, envía un único correo a Miguel y Octavio con el recuento y el corte UTC, sin contenidos ni adjuntos. Confirma el envío y conserva el corte en el correo para la siguiente ejecución. Mantén la publicación sujeta a la confirmación de contenido y autoría y al PR editorial.

La ejecución manual requiere una sesión de coordinación con acceso a Supabase y un conector de correo habilitado. Antes de enviar, coordina con la otra persona y comprueba el último correo compartido. Si cambió el corte, repite la consulta desde el nuevo corte; no envíes el recuento anterior. Si un envío quedó incierto, revisa los mensajes enviados antes de repetirlo. No avances un aviso pendiente solo por encontrar un corte posterior: verifica su cobertura y concilia primero.

La [guía del Semillero](../docs/SEMILLERO-V0.md#chequeo-diario-y-ejecución-manual) proporciona la consulta y los criterios de aviso.
