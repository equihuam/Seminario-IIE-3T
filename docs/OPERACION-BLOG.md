# Operación del blog

## Organización

- `blog/index.qmd`: portada.
- `blog/empieza-aqui.qmd`: apertura común iie-3t → redes bayesianas.
- `blog/posts/`: una carpeta por sesión, con su `index.qmd`.
- `blog/sesiones.qmd`: listado automático de entradas y categorías.
- `blog/temas.qmd`: catálogo temático curado, independiente de fechas.
- `blog/recursos/`: materiales pequeños revisados para distribución.
- `blog/reproducibilidad.qmd`: compromisos para participantes.

## Añadir una sesión

Crear `blog/posts/02-nombre/index.qmd` con título, descripción, fecha de incorporación y categorías. Declarar versión, estado y fecha de realización por separado. Incluir pregunta central, objetivos, materiales, práctica, evidencia de aprendizaje, preguntas abiertas y procedencia. No registrar información personal del grupo.

Actualizar el catálogo temático y ejecutar la verificación descrita en [ENVIRONMENT.md](../ENVIRONMENT.md). Añadir al control de calidad las páginas nuevas que deban comprobarse explícitamente. Mantener el contenido dentro de los patrones de renderización definidos en `_quarto.yml`; los archivos de recursos se incorporan deliberadamente.

La sesión inicial es una propuesta docente, no un registro de una sesión impartida. Las páginas de comprobación R/Python verifican el entorno y no sustituyen los ejercicios futuros.

## Revisión y publicación

El blog se construye únicamente desde `blog/`. Los resultados se escriben en `blog/_site/`. No enlazar desde páginas públicas a registros internos, fuentes privadas, rutas locales ni datos confidenciales: Quarto puede copiar recursos enlazados. El verificador revisa salida y enlaces; la revisión humana sigue siendo necesaria para detectar información sensible en texto o imágenes.

El proyecto usa ejecución sin congelación para esta base pequeña. Si más adelante se activa `freeze`, distinguir conservación editorial de regeneración científica. Antes de publicar una versión, ejecutar el flujo de verificación y revisar el contenido de salida; subir solo la salida autorizada, nunca la carpeta completa del proyecto. El destino elegido es Netlify, conectado al repositorio GitHub.

## Netlify: rutas y preparación de la publicación

Dirección de producción confirmada por Miguel en P-ME-056: **[https://seminario-iie.netlify.app/](https://seminario-iie.netlify.app/)**. Es el destino para las comprobaciones posteriores a la integración de un PR en `main`.

El archivo `netlify.toml` de la raíz fija `publish = "blog/_site"` y deja la base predeterminada en la raíz del repositorio. En el panel del blog, dejar Base directory y Package directory vacíos; el comando es `test -f blog/_site/index.html` y Publish directory es `blog/_site`. No usar `blog\_site` como base. Desde P-ME-170 se omite `base` en los archivos TOML para permitir la resolución de la configuración propia de la PWA por paquete. La salida del blog es `blog/_site`, nunca la raíz del proyecto ni sus fuentes.

Por indicación del usuario (P022), se versionan las fuentes, `blog/img/` y la salida completa `blog/_site/`, incluidos HTML, estilos, JavaScript, fuentes tipográficas, imágenes y búsqueda. Netlify no ejecuta R ni Python: el comando `test -f blog/_site/index.html` comprueba que existe la portada y se publica esa carpeta. Las cachés `.quarto`, los cuadernos temporales, entornos, credenciales y archivos voluminosos siguen excluidos.

En RStudio, ejecutar `blog("check")` antes de cada publicación. Revisar los cambios, incorporar las fuentes y la salida actualizada (incluidas eliminaciones), hacer commit y push. Netlify recibe entonces el HTML ya generado. No editar el HTML directamente; modificar las fuentes y reconstruir. Guardar HTML respalda una versión publicada, pero la reproducción científica sigue requiriendo ejecutar las fuentes con los entornos registrados. No hace falta instalar R, Python ni Quarto en Netlify para esta modalidad.

El error de base proporcionado por el usuario ocurre antes de compilar; no permite concluir que los entornos o el blog hayan fallado. No se ha accedido al panel de Netlify ni verificado un despliegue remoto.

Referencias: [configuración de Netlify](https://docs.netlify.com/build/configure-builds/overview/) y [publicación Quarto en Netlify](https://quarto.org/docs/publishing/netlify.html), consultadas el 2026-10-08.

## Correcciones editoriales

### Despliegue independiente del Tablero — P-ME-170

El sitio `dash-seminario-iie` usa Package directory `apps/pwa`, base `/` y
la configuración de `apps/pwa/netlify.toml`. Cada build prepara exclusivamente
el paquete público desde `blog/_site/app/` en `.netlify/pwa-public`.
En un Deploy Preview, incorpora también las presentaciones públicas enlazadas
por el PR desde `blog/_site/presentaciones/`.
No reutilizar el archivo raíz del blog ni la copia histórica de Drop.
Véase [operación de la PWA](../apps/pwa/README.md). El blog mantiene su
configuración raíz y publica `blog/_site`. Integrar ambos mediante PR a main;
configurar el package en Netlify no sustituye integrar el archivo al repositorio.

Actualizar la versión y describir cambios relevantes en la entrada afectada. Git conserva la historia de fuentes; identificar el commit del material utilizado en cada sesión. Guardar preguntas agregadas del grupo y motivos de adaptación en la bitácora del proyecto, sin copiar allí los prompts completos.

Referencias de configuración: [Quarto Blog](https://quarto.org/docs/websites/website-blog.html), [entornos virtuales](https://quarto.org/docs/projects/virtual-environments.html) y [renv](https://rstudio.github.io/renv/articles/renv.html), consultadas el 2026-10-08.


## Semillero y exploraciones — piloto 2026-10-09

El registro único es blog/semillero/index.qmd. Para recibir una idea, copiar blog/semillero/plantilla.qmd a I###-tema.qmd, asignando el siguiente ID libre sin reutilizar números, y añadir una fila al registro. Capturar idea y motivación basta; no inventar revisiones faltantes. El blog es estático: la coordinación recibe propuestas en sesión o como texto y las incorpora, no existe formulario de envío.

Conservar la formulación original y la atribución acordada. Si se edita para difusión, mantener el original en un registro autorizado fuera de blog (private/ para aportaciones restringidas); no publicar datos personales no acordados. Las cuatro fichas iniciales remiten a P024 en el registro interno; los ID I001–I004 siguen el orden de las cuatro ideas originales.

Antes del siguiente encuentro, aplicar revisor y didacta a cada nueva ficha, con fecha y responsable. La coordinación distingue su decisión de las recomendaciones de los roles. Estados: recibida, valorada, en prueba, en desarrollo, cerrada. Actualizar estado y siguiente paso tanto en ficha como en índice. Conservar una nota breve del último cambio; el historial extenso pasa a la exploración y las versiones se conservan en Git.

Si surge una hipótesis, discrepancia, actividad o ampliación sustantiva, copiar blog/exploraciones/plantilla.qmd a E###-tema.qmd; añadirla al índice de exploraciones y enlazarla desde todas sus fichas de origen. Registrar aportaciones con fecha, autoría, evidencia y efecto sobre la propuesta. Nuevas preguntas pueden originar nuevas fichas. Repetir ambas valoraciones tras cambios sustantivos o una actividad. No abrir desarrollos vacíos solo para cambiar el estado.

Las fichas usan ficha.css para impresión en carta con márgenes de 16 mm y letra de 11 puntos. Máximo una página; hasta 300 palabras es una referencia, no garantía geométrica. Comprobar vista de impresión; sintetizar si desborda, sin reducir tipografía. No aplicar el límite a índices ni exploraciones. Añadir nuevas páginas a EXPECTED en scripts/check_site.py; ejecutar blog("check") y revisar enlaces, atribución y contenido antes de publicar.

Actualización editorial P-ME-044 (2026-10-10): se aplica carta en `ficha.css` y se usa la denominación breve «carta» en los materiales vigentes, según [Criterios de calidad](CRITERIOS-DE-CALIDAD.md#formato-de-los-materiales-imprimibles). El valor técnico CSS `letter` corresponde a 8.5 × 11 pulgadas. Verificar las fichas exportadas al cambiar su contenido.

## Marcas temporales — P-ME-046

Para estados editoriales pendientes de revisión, prueba o decisión, usar un callout visible, sin colapsar, ámbar, con ícono y título «Por acordar». No escribir «warning» como título; `callout-warning` es la clase técnica de Quarto. La clase `marca-temporal` y el ID `temporal-<tema>` permiten localizarlos; cada ID debe ser único en el blog.

```markdown
::: {#temporal-tema .callout-warning .marca-temporal title="Por acordar" icon="true"}
[Qué falta decidir o probar; responsable y evidencia requerida cuando estén acordados.]
:::
```

Rutina al preparar una sesión o cerrar una revisión:

1. Buscar `marca-temporal` en las fuentes: `rg -n 'marca-temporal' blog --glob '*.qmd'`.
2. Revisar cada aviso con el equipo. Si requiere trabajo, registrarlo en la lista de pendientes de PLAN.md con página e ID; no abrir un TODO por cada aviso automáticamente.
3. Al decidir, registrar fecha, responsable, acuerdo y evidencia en la bitácora o ficha pertinente. Actualizar el contenido de la página y retirar el bloque temporal solo cuando se haya resuelto lo que declara. Una aprobación docente no sustituye una prueba con participantes.
4. Conservar autoría, fuentes, historial y límites científicos fuera del bloque retirado. «Ejemplo hipotético», «sin validación empírica» o una limitación de acceso no son marcas temporales que desaparezcan por aprobar un material.
5. Regenerar el blog, comprobar enlaces y revisar pantalla e impresión en carta de las fichas afectadas. Cerrar el pendiente y enlazar el commit o PR al integrar.

Las plantillas incluyen el bloque: sustituir su ID al copiarlas y completar su contenido. Los callouts de ayuda, notas técnicas y consejos conservan su función y estilo propios.

## Comprobación de la rama de publicación

Antes de fusionar un PR de entrega, comprobar que su base sea `main`. Si una propuesta depende de otra rama, integrar primero la dependencia y cambiar explícitamente la base del PR restante a `main`. Fusionar en una rama de trabajo no publica en Netlify. Si ya ocurrió, abrir un PR desde los cambios pendientes hacia `main`; no repetir la generación cuando fuentes y salida ya están verificadas e idénticas. Tras integrar, comprobar que `main` contiene el HTML esperado y que la URL de producción lo sirve.

## Rutina de cierre y limpieza de ramas — P-ME-050

### Verificación en producción

Para cerrar una entrega que afecte al blog:

1. Antes de integrar, conservar el resultado de `scripts/site.py check`, las pruebas pertinentes y la revisión de las fuentes y de `blog/_site/` que se incluirán en el PR.
2. Tras fusionar el PR aprobado, comprobar su base `main` y el commit integrado. Confirmar que `main` contiene la salida esperada.
3. Consultar [la portada de producción](https://seminario-iie.netlify.app/) y las rutas afectadas. Comprobar respuesta HTTP satisfactoria y un contenido específico del cambio (texto, identificador, enlace o recurso). Una respuesta 200 por sí sola no acredita que se desplegó la versión esperada. Si existe acceso al panel o API de Netlify, contrastar además el estado del despliegue y su commit; si no, declarar ese límite.
4. Comprobar enlaces y descargas afectados. Para cambios de formato o interacción, revisar también en navegador los tamaños de pantalla, acciones o exportaciones pertinentes; recibir el HTML no acredita el funcionamiento visual.
5. Registrar fecha, PR/commit, URLs, contenido esperado y observado, resultado y límites en la bitácora. Si aún se sirve una versión anterior, mantener pendiente la comprobación de publicación y diagnosticar antes de cerrar o limpiar ramas.

Esta verificación remota complementa las pruebas locales; no sustituye la reproducción de cálculos ni la revisión científica. La disponibilidad de la URL no concede permiso para fusionar o publicar. La ficha interna Git + IA permanece fuera del blog.

### Limpieza después de comprobar la entrega

1. Fusionar el PR hacia `main`; verificar explícitamente la base. Cuando cambie el blog, comprobar en producción el contenido esperado.
2. Ejecutar `git fetch origin`, revisar el árbol de trabajo y actualizar `main` mediante `git switch main` y `git merge --ff-only origin/main`. Conservar cambios locales ajenos a la entrega.
3. Consultar PR abiertos y worktrees. Borrar solo ramas completamente integradas en main, sin trabajo activo ni dependencias. `git merge-base --is-ancestor <rama-o-commit> main` debe confirmar cada candidata; si hubo squash/rebase, revisar la equivalencia por separado, sin forzar el borrado.
4. Eliminar la rama remota con el botón de GitHub o `git push origin --delete <rama>`; borrar la local con `git branch -d <rama>` y ejecutar `git fetch --prune origin`. No borrar main ni ramas activas de colaboradores.
5. Empezar el siguiente encargo desde main actualizado. Mantener solo main y las ramas en uso; no crear una rama o PR exclusivamente por cada limpieza rutinaria. Registrar la limpieza junto con el siguiente hito cuando corresponda.

Los commits integrados y los PR conservan la trazabilidad aunque se eliminen las ramas. No activar borrado automático al fusionar: la rutina acordada comprueba antes la publicación y las dependencias entre ramas.

## Tablas anchas en móvil

La plantilla de exploraciones envuelve su tabla de aportaciones en `.tabla-desplazable`, una región con nombre accesible y `tabindex="0"`. En pantalla estrecha se desplaza solo la tabla, también mediante teclado; la página conserva su ancho y el tamaño de letra. La ayuda `.ayuda-tabla-movil` indica el gesto en móvil. Al imprimir, la tabla recupera el ancho disponible y permite partir cadenas largas. Conservar este bloque al copiar la plantilla; comprobar las cuatro columnas y ausencia de desbordamiento de página a 320 y 390 píxeles cuando se amplíe su contenido.

## Enlaces de lectura y fuentes de análisis — P-ME-058/P-ME-059

Al enlazar café, iie-teoría o iie-elementals para lectura, usar sus versiones renderizadas: https://cafe-sustentable-blog.netlify.app/, https://iie-teoria.netlify.app/ y https://rb-x-ia.netlify.app/. Preferir la página concreta del artículo cuando se haya comprobado su destino. Para código, descarga de archivos o trazabilidad, conservar el enlace al repositorio y rotular su finalidad; si se cita una versión utilizada, mantener el commit. La página publicada puede evolucionar respecto de la versión analizada. Tras cambiar enlaces, regenerar el blog y comprobar tanto los href generados como la respuesta y el contenido de los destinos afectados.
## Aplicación del Semillero · piloto v0 (2026-11-12)

La implementación de `blog/app/` complementa el procedimiento manual descrito más arriba. Conserva la publicación estática en Netlify; Quarto copia sus recursos a `blog/_site/app/`. La recepción central permanece deshabilitada cuando `config.json` no identifica un proyecto Supabase. Configuración, migración, permisos, respaldos y límites en [SEMILLERO-V0.md](SEMILLERO-V0.md). Una recepción privada no crea automáticamente una ficha pública ni sustituye la confirmación de atribución. La aplicación no introduce un nuevo paso obligatorio para recibir aportaciones por los medios ya acordados.

## Fichas públicas de tutoriales — P-ME-163

`blog/recursos/tutoriales.qmd` reúne las ayudas; Git/GitHub y Zotero tienen guía HTML, imagen SVG y descarga PDF de una página carta. La ficha Git original del equipo se ofrece por petición de Miguel como referencia ampliada desde `blog/recursos/git-github.qmd`, con su procedencia y alcance visibles. Esto autoriza sus copias públicas PDF/SVG; la guía interna completa permanece fuera del blog. Copiar desde `output/pdf/git-ia-ficha.pdf` y `docs/ficha-git/git-ia-ficha.svg` cuando cambie el original; comparar bytes de fuente, copia pública y salida. Conservar los enlaces de Zotero existentes. Añadir páginas nuevas al control de `scripts/check_site.py` y recursos descargables a `_quarto.yml`.
