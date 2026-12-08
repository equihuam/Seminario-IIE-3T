# Verificación de PWA y materiales locales

Fecha de comprobación: 2026-12-03. Instrucción: P-ME-230. Base local: e470e8f. Diagnóstico, sin despliegues ni cambios de credenciales, catálogo, referencias, propuestas o documentos de Drive.

## Sincronización de Zotero

En Edge, sesión existente de Miguel, sitio https://dash-seminario-iie.netlify.app/app/: Lecturas → Actualizar lecturas mostró primero «Sincronizando catálogo con Zotero…» y terminó con «No se pudo sincronizar con Zotero. Se muestra el último catálogo disponible». La propuesta existente y el catálogo previo permanecen accesibles. No se enviaron códigos ni se generaron propuestas de ensayo.

Comprobación HTTP contra la URL de Supabase tomada de config.json publicado: POST a /functions/v1/sync-reading-catalog devuelve 404, código NOT_FOUND, mensaje Requested function was not found. OPTIONS también devolvió 404 en el proyecto configurado localmente. La función no está disponible en ese proyecto; no se atribuye este error a las referencias de Zotero ni a su clave, cuyo funcionamiento no se pudo probar.

Pendiente operativo: desplegar la función según scripts/lecturas/README.md, verificar el secreto de lectura y la migración 202611270001, y repetir el botón con una cuenta habilitada. La ausencia de función no demuestra el estado del secreto o de la migración. No se aplicaron cambios administrativos durante este diagnóstico.

## Materiales de Google Drive

Carpeta consultada mediante conector autenticado: https://drive.google.com/drive/folders/16xuQsAbpCh7l5GuAEVOe2rrgU027_ZCr. Contenía cuatro archivos, todos PPTX. Se descargaron sin cambiar organización ni permisos, en .local/drive-materiales/2026-12-03/, excluida de Git. Cada copia coincide en tamaño con Drive y pasa la comprobación ZIP/CRC con ppt/presentation.xml presente. Esto comprueba acceso e integridad estructural, no una revisión visual en PowerPoint.

| Archivo | Bytes | SHA-256 |
| --- | ---: | --- |
| Introduccion_Bayes-v2.pptx | 35336 | d4ba259eb48eaec7d782f5cd263fd89ca55e0f2211504ff51501c9ab5ae96f59 |
| Introduccion_Bayes-v3.pptx | 35448 | ad170bda1018575558019b365f333d7cadcb89d48daeb60389edf0dd30c4af66 |
| Introduccion_Bayes.pptx | 37705 | 4ff4ec35d60c30c5473c071ab4ae77f7c83d37af661dab6450c5115092228c57 |
| Introduccion-iie3t-redes-bayesianas-v5.pptx | 18074607 | 0611da2377f2d3e21dbcffc031d7b38de6018c65cb7490f8fee3cacfcc209303 |

El manifiesto local manifest.json conserva IDs de Drive, fecha de modificación, rutas y huellas; no contiene enlaces temporales de descarga. La copia IIE v5 coincide byte por byte con output/Introduccion-iie3t-redes-bayesianas-v5.pptx. Las tres variantes Introduccion_Bayes no estaban en output y ahora están disponibles en la carpeta local indicada. Las versiones IIE v3 y v4 ya existen en output, pero no están en esta carpeta de Drive y no se cotejaron contra un respaldo remoto.

Alcance: cuatro archivos de la carpeta acordada, no todo Drive ni todos los documentos privados del proyecto. Las copias en .local no se transfieren a Fragaria mediante pull. Tampoco queda acreditada una sincronización automática de Google Drive para escritorio: se realizó una descarga explícita mediante el conector.
