# Bitácora del desarrollo de la experiencia formativa

Registro breve de la evolución de la propuesta. Las instrucciones originales se conservan en la carpeta [`prompts/`](prompts/) (registro colaborativo versionado en Git); el estado vigente, en [PLAN.md](PLAN.md). Las entradas B001–B004 se reconstruyen retrospectivamente el 2026-10-08 a partir de la conversación, sin atribuirles horas ni fechas originales desconocidas. Nuevos hitos se añadirán sin borrar la historia.

## B001 — Planteamiento inicial

Registro retrospectivo: 2026-10-08. Prompt: P001.

Se plantea una experiencia formativa para comprender y construir redes bayesianas orientadas al IIE según el modelo de tres capas del equipo. Se identifican como asuntos por precisar el público, el alcance y la duración. En esta etapa no se crearon materiales ni archivos.

## B002 — Delimitación del espacio de trabajo

Registro retrospectivo: 2026-10-08. Prompt: P002.

Se crea `Seminario-IIE-3T/` y se traslada allí el SVG del modelo. La inspección de la carpeta confirma su ubicación; los proyectos hermanos se mantienen independientes. No había otros productos previos del seminario que reubicar.

## B003 — Configuración inicial y plantilla documental

Registro retrospectivo: 2026-10-08. Prompt: P003.

Se documentan propósito, directivas, plan, criterios de calidad y una plantilla para participantes, inspirada en la referencia de organización proporcionada. El SVG fundamenta la distinción entre capas. Dos repositorios teóricos resultan inaccesibles remotamente; se registra la limitación. Se comprueban ocho documentos y sus enlaces locales; aún no hay ejercicios ejecutables.

## B004 — Ajuste con fuentes locales

Registro retrospectivo: 2026-10-08. Prompt: P004.

La revisión selectiva de las copias locales permite distinguir IIE escalar operativo/TAN, ampliación vectorial, anclaje experto y alternativas de resumen posterior. Se incorporan precisiones causales y pruebas previstas para grafos, TAN y multimodalidad. Versiones y alcance de lectura quedan en `docs/FUENTES-Y-DECISIONES.md`. Se verifican enlaces; no se ejecuta código de referencia ni se modifican esos repositorios.

## B005 — Reproducibilidad y diseño adaptativo

Fecha de registro: 2026-10-08. Prompt: P005.

Se incorpora la reproducibilidad como concepto, diseño y ética; se acuerda una apertura accesible desde iie-3t hacia redes bayesianas y selección posterior de temas según el grupo. Se crean esta bitácora y el registro separado de prompts, con mantenimiento definido en `AGENTS.md`. Se actualizan propósito, plan, calidad y plantilla. La recomendación editorial es Quarto Blog por sesiones más índice temático; se consulta documentación oficial, sin implementar ni publicar un sitio. La revisión documental comprueba enlaces locales, cinco prompts y cinco hitos; no hay pruebas computacionales que ejecutar. Pendientes: diseño de la primera sesión y decisión del usuario sobre implementar Quarto.

## B006 — Blog local, entornos y preparación del primer commit

Fecha de registro: 2026-10-08. Prompt: P006.

Se implementa el blog con ocho páginas, propuesta de apertura, catálogo, ficha vacía y comprobaciones R/Python. El SVG se ubica en `img/`; una copia web convierte etiquetas de Inkscape sin alterar el original. Se inicializa Git en `main`, con exclusiones y control de índice para archivos privados, credenciales conocidas y tamaño máximo de 5 MiB. Python 3.12.14 usa `.venv`; R 4.6.0 usa `renv`; Quarto 1.10.18 genera el sitio. Versiones y operación se documentan en `ENVIRONMENT.md`. Los prompts permanecen locales, fuera de Git y del blog.

Verificado: generación completa con ejecución nueva de ambos lenguajes (resultado esperado 1.3); consistencia de dependencias; ocho páginas y enlaces locales; tres pruebas del control de Git; navegación por sesiones y menú móvil; revisión visual de portada e introducción, sin desbordamiento horizontal a 1440 y 390 píxeles. Se corrigieron el lanzador Quarto con espacios, una opción innecesaria de caché y los textos SVG omitidos por el navegador. R emitió advertencias de configuración regional, sin impedir los resultados. Las verificaciones corresponden a esta máquina; no se declara reproducción independiente ni validación científica del IIE. Configuración lista para el primer commit local autorizado; publicación remota, licencia y revisión docente del material siguen pendientes.

## B007 — Revisión conceptual y recuperación del caso climático

Fecha de registro: 2026-10-08. Prompt: P007.

Se recuperan el grafo y las CPTs de la entrada original de Cafe-blog (ocho nodos y ocho arcos), con autoría y huellas de fuentes. La revisión precisa ausencia de arco, separación-d, no rechazo estadístico, observación/intervención y dinámica; identifica la degeneración de Eco=plantacion y la coincidencia particular de condicionar/intervenir las raíces. Se incorporan guía Quarto, funciones reutilizables, guion R y pruebas. Los números se declaran hipotéticos; no se valida una interpretación causal ecológica ni se implementa el IIE. Cafe-blog permanece sin modificar.

Verificación ejecutada con R 4.6.0, bnlearn 5.2.1 y dagitty 0.3-4, registrados en renv.lock: `Rscript tests/test-clima.R` finalizó correctamente (CPTs, transferencia, separación-d, enumeración, intervención, consultas inválidas y simulación/ajuste); `Rscript scripts/clima-ejemplo.R` produjo 0.9896000 / 0.8395755 / 0.9896000 para los tres escenarios de E. Prueba de independencia marginal sobre datos simulados: p=0.6268, interpretada como no rechazo. Se corrigió durante la prueba el manejo de la dimensión sin nombre que devuelve intervention() en el nodo intervenido.

`.venv/Scripts/python.exe scripts/site.py check` completó consistencia del entorno, ejecución nueva de nueve páginas y revisión de enlaces y límites de publicación. Las tres pruebas Python del control del repositorio pasaron. Inspección visual del PNG del grafo: ocho nodos legibles, flechas sin cruces ni recortes; no se efectuó una revisión completa del diseño de la nueva página en navegador. R conserva advertencias de configuración regional sin afectar el resultado. Se permite explícitamente un solo recurso R descargable; los demás límites de publicación permanecen activos. Pendiente: revisión docente y eventual definición empírica de variables/mecanismos, no necesaria para usarlo como ejercicio sintético. Sin publicación remota ni commit en esta entrega.

## B008 — Roles explícitos y encargos precisos

Fecha de registro: 2026-10-08. Prompts: P008 y P009.

A petición del usuario, se incorporan a AGENTS.md los roles de ilustrador científico, diseñador didáctico y revisor conceptual, con alias, responsabilidades, entregables y criterios de aceptación. Se añade una plantilla opcional de prompts y ejemplos, incluido un diagrama hipotético de plates. Se distingue adopción de rol de delegación explícita, revisión propia de independiente y diagnóstico de corrección autorizada. Las omisiones menores se resuelven con supuestos declarados; las decisiones científicas sustantivas se consultan. PLAN.md refleja esta incorporación.

Verificación documental: lectura de las pautas y revisión de coherencia con los límites del proyecto; git diff --check terminó con código 0. No se ejecutaron pruebas de software ni se generó el diagrama del ejemplo: esta entrega configura la interacción. Se preservaron los cambios previos del proyecto. Sin commit ni publicación.

## B009 — RStudio como punto de entrada

Fecha de registro: 2026-10-08. Prompt: P011.

Se crea Seminario-IIE-3T.Rproj con UTF-8, sangría de dos espacios y sin restauración/guardado de workspace o historial. La activación renv existente se conserva; las sesiones interactivas incorporan blog() y seleccionan .venv para Quarto/Python. ENVIRONMENT.md explica construcción, verificación, vista previa desde Terminal y uso del repositorio en RStudio. No se alteran preferencias globales ni se agregan paquetes.

Verificación: arranque real de Rterm interactivo con renv y blog() disponibles; selección de Python comprobada; blog("check") desde R reconstruyó las nueve páginas y superó la comprobación de dependencias, enlaces y límites de publicación. Un primer intento con --interactive fue rechazado por R en Windows; se sustituyó por una sesión de terminal interactiva. No se automatizó la interfaz gráfica de RStudio. Se conservaron los cambios anteriores; no se hizo commit adicional.

## B009 — Presentación introductoria con diagramas editables

Fecha de registro: 2026-10-08. Prompt: P010.

Se aplican en esta conversación los roles de didacta, ilustrador y revisor conceptual, según AGENTS.md. Se crea un PPTX de diez diapositivas en output/Introduccion-iie3t-redes-bayesianas-v1.pptx, con fuente reconstruible en presentaciones/. Secuencia: tres capas, grafo generativo, componentes gráfico/numérico, ejemplo climático progresivo, repetición por sitios y plates, leyenda y comprobación. Notas con fuentes y respuesta esperada. El archivo queda excluido de Git conforme a la política del proyecto; no se publica ni se añade al blog.

Revisión conceptual: se distingue el esquema mínimo del manuscrito de la implementación escalar/TAN; θ designa parámetros de observación compartidos y fijados; el plate repite sitios sin implicar una transición temporal. Se conservan las probabilidades hipotéticas del caso climático y se comprueba normalización e inferencia. Revisión visual: diez diapositivas renderizadas desde el PPTX final reimportado. Se detectaron puntas de flecha invertidas en la primera exportación y se corrigieron con tail en los conectores; se revisaron nuevamente las cinco diapositivas con grafos. El borrador descartado queda en .local/.

Evidencia: finalizador sin hallazgos de integridad o geometría, diez diapositivas, Arial y reimportación correcta; verificador XML adicional confirma 125 formas/cuadros de texto, 20 conectores adheridos a nodos, dos tablas nativas, cero imágenes y respuesta en notas. La suma de probabilidades pasa. La ejecución del generador produjo el recibo correcto y los diez PNG, pero el proceso Node devolvió código 1 sin diagnóstico adicional después del mensaje FINAL; no se toma ese código como éxito del proceso. La validación adicional del archivo se ejecutó por separado. No se probó en PowerPoint nativo. scripts/site.py check completó el sitio de nueve páginas y sus cálculos; advertencias regionales de R sin afectar resultados. Revisión conceptual propia, no independiente. Sin commit ni publicación remota.

## B011 — Discusión del vínculo contexto-condición

Registro: 2026-10-08. Prompt: P012. Revisión conceptual, sin modificación del PPTX en este turno.

La observación del usuario orienta el esquema introductorio hacia X→Y←Z, separando proceso generativo de inferencia diagnóstica. El manuscrito §5.1 admite esta distinción y separa contexto, presiones e historia. Se señala que omitir X→Z en el grafo mínimo también supone un prior de Z independiente de X; un modelo ampliado puede representar causas compartidas. La trayectoria de declive y eventual reorganización bajo cambio climático se considera hipótesis plausible, no resultado garantizado. Se distingue referencia histórica de referencia ajustada al nuevo contexto, y sucesión temporal de actualización estática. No se afirma que observar Y cause Z.

Nota de identificación por edición concurrente: B009 aparece dos veces en el registro. Para referencias futuras, B010 designa exclusivamente la entrada «Presentación introductoria con diagramas editables», vinculada a P010; B009 designa «RStudio como punto de entrada», vinculada a P011. Se conservan las entradas originales y esta nota resuelve la ambigüedad sin borrar historial. El prompt actual se registra como P012 para conservar unicidad.

## B012 — Portada: reconocimiento de las incertidumbres

Fecha de registro: 2026-10-08. Prompts: P013 y P014.

Se adopta «De las señales del ecosistema a un diagnóstico que reconoce las incertidumbres» en la portada. La formulación destaca que el diagnóstico explicita y considera las incertidumbres. Se actualiza la fuente Quarto y se regenera el blog; el texto nuevo se comprueba en el HTML local. Sin publicación remota ni commit adicional.

## B013 — Arco contexto-condición como hipótesis abierta

Fecha de registro: 2026-10-08. Prompt: P015.

Se conserva X→Z con trazo discontinuo y leyenda explícita de relación en evaluación en las diapositivas 3, 7 y 8. Las notas distinguen incertidumbre sobre la estructura de intensidad de dependencia: cada modelo formal debe incluir o excluir el arco. Se preserva v1 y se entrega v2 con diez diapositivas y objetos editables. Se guarda un ejercicio posterior para contrastar ambas estructuras, precisar referencia y escala temporal, discutir identificación de Z y valorar evidencia favorable, contraria o insuficiente. Un resultado no significativo no demuestra independencia. Se actualizan README, PLAN y decisión D14.

Verificación: PPTX final reimportado, diez diapositivas renderizadas y revisadas visualmente; 125 formas/cuadros de texto, 20 conectores adheridos (cinco discontinuos), dos tablas nativas y cero imágenes. Verificador XML y probabilidades correcto. El generador produjo recibo de validación y renders, aunque Node devolvió código 1 después del mensaje final sin diagnóstico adicional; la validación separada sí terminó con código 0. No se probó en PowerPoint nativo. scripts/site.py check pasó para nueve páginas, con advertencias regionales de R sin afectar resultados. Sin commit ni publicación remota.

## B014 — Plates anidados y mapa de México

Fecha de registro: 2026-10-08. Prompt: P016.

Se añade a v2 una extensión de dos diapositivas, conservando la comprobación al final. v3 contiene doce diapositivas, el mapa original de IIE 2018 y un diagrama editable con contexto por zona/clase y señales por píxel. Las notas distinguen índices, pertenencia, escala espacial, parámetros compartidos y alcance didáctico frente al modelo operativo. Se conserva X→Z discontinuo y una pregunta oral con respuesta esperada.

Verificación: finalizador y reimportación correctos; doce renders revisados. Verificador XML separado con salida 0 confirma 149 formas, 24 conectores adheridos, seis discontinuos, dos tablas, una imagen cartográfica y probabilidades normalizadas. La primera ejecución falló al reordenar con identificadores internos; se corrigió usando los identificadores canónicos de inspect. La ejecución final produjo archivo, recibo y doce renders, aunque Node devolvió código 1 después de completar la salida, sin diagnóstico adicional. No se probó PowerPoint nativo. scripts/site.py check pasó para nueve páginas; advertencias regionales de R. Sin commit ni publicación.

## B015 — Consolidación del avance en Git

Fecha de registro: 2026-10-08. Prompt: P017.

Se prepara el commit del avance acumulado: integración RStudio, roles, ejemplo climático y revisión conceptual, scripts de presentaciones y sus verificaciones, acuerdos didácticos y nueva frase de portada. Se excluye expresamente el mapa PNG de 9 602 021 bytes para respetar el límite de 5 MiB; permanece intacto localmente, con huella y requisito de recuperación documentados en presentaciones/README.md. Los PPTX, prompts y entornos continúan fuera de Git.

Verificaciones previas correctas: tres pruebas Python, pruebas R del ejemplo climático, verificador de la presentación v3 (doce diapositivas), reconstrucción del blog de nueve páginas con comprobación de enlaces y publicación, y control del índice de 54 archivos. Persisten advertencias regionales de R sin impedir resultados. Se registra una consolidación local autorizada, sin subida a un remoto ni publicación del blog.


## B016 — Carpeta editorial blog y verificación de dependencias

Fecha de registro: 2026-10-08. Prompts: P019 y P020.

El usuario confirma que completó el push a GitHub. Por su nueva indicación se renombra `site/` a `blog/`, incluidas las rutas de RStudio, ejercicios, verificadores, documentación y exclusiones de Git. Se conservan los nombres de los comandos existentes y el SVG original intacto. D16 actualiza la ruta histórica de D12 sin reescribir el registro.

La primera comprobación detectó 23 paquetes de R instalados pero no registrados, asociados a las herramientas de GitHub y pak. Se incorporaron sus versiones a renv.lock mediante snapshot, sin instalar ni actualizar paquetes. La segunda ejecución desde R (`source("scripts/rstudio.R"); blog("check")`) terminó correctamente: entorno renv sincronizado, dependencias Python consistentes y nueve páginas reconstruidas con código R/Python, enlaces y límites de publicación verificados. Pasaron las tres pruebas Python, las pruebas R del ejemplo climático y el control de política sobre los 54 archivos actuales. Se verificó la ausencia de la carpeta antigua, las exclusiones de productos y la conservación exacta del SVG. Persisten las advertencias regionales de R ya conocidas. Sin commit ni push en este cambio.


## B017 — Diagnóstico del primer despliegue Netlify

Fecha de registro: 2026-10-08. Prompt: P021.

El log aportado informa una base inexistente antes de compilar. No había netlify.toml local; se añade configuración de rutas con base en la raíz y salida blog/_site. Se documenta que la salida está fuera de Git y que corregir la base no instala los entornos ni habilita compilación remota. Se plantea elegir entre generación local y automatización; se deja documentada la publicación manual del resultado verificado como opción inicial. No se accedió a Netlify ni se cambió su configuración remota.

Validación: TOML leído con tomllib y rutas dentro del proyecto; scripts/site.py check terminó correctamente, con renv sincronizado, pip check correcto y nueve páginas reejecutadas y verificadas. Persisten advertencias regionales de R conocidas. Sin commit, push ni despliegue; elección del mecanismo de publicación pendiente.


## B018 — HTML versionado para el vínculo GitHub–Netlify

Registro: 2026-10-08. Prompt: P022.

Se adopta la generación local y publicación del HTML desde GitHub. Se incluyen blog/_site y blog/img en Git, se ajusta el control de política con una excepción exclusiva para la salida pública y se conserva el bloqueo de secretos, archivos privados y tamaños superiores a 5 MiB. Netlify comprueba que exista la portada y sirve blog/_site sin ejecutar R/Python. Las cachés y entornos permanecen excluidos. Esta decisión reemplaza la exclusión histórica de la salida, no la exigencia de reproducción.

Verificación: scripts/site.py check correcto para nueve páginas; cuatro pruebas Python correctas; los 35 archivos de salida (1.58 MiB en conjunto) pasan la política y ninguno está excluido de Git. Entornos consistentes; advertencias regionales de R conocidas. Se preparan los archivos en el índice para el próximo commit. No se ha realizado un despliegue remoto.


## B019 — Construcción Quarto desde el panel Build de RStudio

Registro: 2026-10-08. Prompt: P023.

El .Rproj tenía BuildType: Website y WebsitePath: blog, que invocan rmarkdown::render_site y explican el error aportado. Se configura BuildType: Custom con scripts/build-blog.cmd, un lanzador Windows del flujo existente scripts/site.py check. Conserva entornos, comprobaciones, preparación del SVG y propagación del código de salida. Se actualizan las instrucciones: reabrir el proyecto y utilizar Build All (Ctrl+Shift+B), o blog("check") desde la consola.

Verificación: ejecución directa del mismo lanzador .cmd terminó con código 0, renv y pip consistentes, nueve páginas reejecutadas y enlaces/límites de publicación verificados. No se automatizó el botón en la interfaz de RStudio. Persisten advertencias regionales de R conocidas. Sin commit ni push.

## B020 — Valoración conceptual y didáctica de cuatro ideas

Fecha de registro: 2026-10-08. Prompt: P024.

Se aplicaron los roles revisor y didacta en la conversación, sin revisión independiente. Lectura de README, PLAN, fuentes y decisiones, apertura del blog y revisión climática; consulta selectiva directa del manuscrito iie-teoria, especialmente §3.4, §§10–11 y §21.3. HEAD y SHA-256 coinciden con los registrados en FUENTES-Y-DECISIONES. Se contrastó la distinción entre condicionamiento e intervención con Graphical Causal Models de C. Shalizi (capítulo 22, https://stat.cmu.edu/~cshalizi/uADA/12/lectures/ch22.pdf).

Recomendación entregada en conversación: analogía diagnóstica como entrada; núcleo IIE-3T y observación imperfecta; razonamiento diagnóstico y predictivo; independencia condicional aplicada a monitoreo, mediación y selección; extensión gradual a existencias, servicios, acceso y beneficios. Gestión como hilo conductor. Distinguir atributos reales de mediciones, contexto de presiones y manejo, e inferencia de intervención. Mantener el arco contexto-condición como cuestión abierta y los desarrollos socioecosistémicos como propuestas. Secuencia adaptativa, sin duración total ni perfil de participantes confirmados. No se modifican programa, blog o presentación; no se ejecutaron modelos ni se atribuye validación empírica a esta revisión.


## B021 — Semillero de una página y espacio de exploraciones

Fecha de registro: 2026-10-09. Prompts: P025–P027.

Se implementan blog/semillero/ con registro único, cuatro fichas I001–I004 (202–229 palabras), plantilla y estilo de impresión; blog/exploraciones/ con guía y plantilla de desarrollo que recibe aportaciones y preguntas derivadas. Las fichas tienen valoración explícita por los roles revisor y didacta, aplicados en conversación, sin subagentes ni revisión independiente. Las recomendaciones siguen propuestas pendientes de decisión docente y prueba con participantes. Se preserva el original de las cuatro ideas en P024; las nuevas instrucciones se registran retrospectivamente cuando corresponde.

El protocolo establece recepción, valoración antes del siguiente encuentro, decisión docente y retorno de resultados; incluye estados, IDs estables, atribución, fuentes, cambios y vínculos en ambos sentidos al abrir una exploración. Se integra navegación del blog y se actualizan README, PLAN, AGENTS, operación editorial y D18. El blog es estático: la coordinación recibe propuestas en sesión o como texto; no se creó un formulario ni una automatización programada.

Verificación: scripts/site.py check terminó con código 0; renv y dependencias Python consistentes, 17 páginas generadas y enlaces/límites de publicación verificados. Cuatro pruebas de política del repositorio correctas. Impresión mediante Playwright/Edge y pdfinfo: cuatro fichas y plantilla, una página A4 cada una; se inspeccionaron las cinco imágenes renderizadas con Poppler y la captura del índice, sin recortes ni superposición. El intento inicial con el lanzador Edge directo no sincronizó bien las salidas; la verificación se realizó con Playwright esperando cada PDF. Productos de QA conservados en private/qa-semillero, fuera del blog y de Git. Persisten advertencias regionales conocidas de R. git diff --check sin errores de espacios (avisos de normalización CRLF). Sin commit, push ni despliegue remoto.


## B022 — Preparación del commit y push autorizados

Fecha de registro: 2026-10-09. Prompt: P028.

Se prepara el hito del semillero con sus fuentes, pautas, registro y HTML generado. Verificación previa: 17 páginas, enlaces y límites de publicación correctos; las comprobaciones completas y visuales constan en B021. Tras fetch, main y origin/main coinciden en 218850f. Se revisaron los cambios de salida: navegación nueva y resultados regenerados de los ejemplos, con variación de simulación y advertencias regionales ya conocidas; no se modificaron sus fuentes científicas. PROMPTS y productos privados de QA permanecen excluidos. Se ejecutará el control del índice antes del commit y un push normal a origin/main; la confirmación final de Git se comunicará en la conversación.

## B023 — Reestructuración de 'Empieza aquí': salud ecosistémica, pensamiento sistémico, DAGs y DBNs

Fecha de registro: 2026-10-09. Prompts: P030–P035.

Se reestructura la página inicial `blog/empieza-aqui.qmd` incorporando la metáfora de salud e integridad ecosistémica (enfoque de Ecosalud / Margulis / Equihua et al., analogías del atleta/campo de golf y de la pecera), los fundamentos de pensamiento sistémico (Forrester, Sterman, Senge, Meadows), el modelo iie-3t estructurado en tres capas analíticas y la formalización en grafos acíclicos dirigidos (DAG) para descomponer la distribución de probabilidad conjunta del sistema. Se aborda la aparente tensión con los ciclos de retroalimentación explicando su desdoblamiento temporal natural en Redes Bayesianas Dinámicas (DBN / $t_0 \to t_1$). Se incluye un recuadro colapsado con la intuición cualitativa del razonamiento bayesiano (*a priori*, evidencia, *a posteriori*) orientado a participantes sin formación numérica formal. Se acota el concepto de resiliencia como persistencia/transición temporal, reservándolo para modelos dinámicos y evitando la ambigüedad terminológica en la portada.

Verificación ejecutada: `scripts/site.py check` completó la sincronización de dependencias (`renv` y `.venv`), la renderización completa de las 17 páginas del blog con ejecución de código R y Python, comprobación de enlaces y límites de publicación. Pruebas unitarias de política del repositorio (`test_repo_policy.py`) y pruebas del caso climático (`test-clima.R`) superadas con código 0.

## B024 — Adopción de prompts colaborativos versionados y estrategia de ramas en Git

Fecha de registro: 2026-10-09. Prompts: P037, P038, P039 (en `prompts/miguel.md`).

Se adopta el esquema de trabajo colaborativo entre Miguel y Octavio:
1. **Registro distribuido de prompts en Git:** Se sustituye el archivo único local por la carpeta `prompts/` versionada en Git, con archivos separados por colaborador (`prompts/miguel.md` y `prompts/octavio.md`) y un `README.md` con las directivas. Esto evita conflictos de fusión en Git y asegura la trazabilidad del trabajo asistido por IA.
2. **Ajuste de políticas y scripts de control:** Se elimina `PROMPTS.md` de `.gitignore` y de las restricciones de `scripts/check_repo.py`; se actualiza `tests/test_repo_policy.py` para validar la admisión de la carpeta `prompts/`.
3. **Formalización del flujo de ramas:** Se actualizan `AGENTS.md`, `docs/FUENTES-Y-DECISIONES.md` (D19) y `PLAN.md` para establecer la convención de ramas `miguel/<tema>`, `octavio/<tema>` y vertido a `main` únicamente tras acuerdo y verificación.

Verificación: Pruebas unitarias `python -m unittest discover tests` ejecutadas con código 0; regeneración y enlaces del blog validados con `scripts/site.py check`. Commit y push a `origin/main` autorizados y ejecutados.

## B025 — Actualización de la presentación introductoria (v4, 14 diapositivas)

Fecha de registro: 2026-10-09. Prompts: P040–P042 (en `prompts/miguel.md`). Rama: `miguel/actualizacion-presentacion`.

Se genera la versión v4 de la presentación introductoria (`output/Introduccion-iie3t-redes-bayesianas-v4.pptx`) con 14 diapositivas en formato 16:9, aplicando los roles de didacta, revisor conceptual e ilustrador científico:
1. **Salud ecosistémica y microcosmos sistémico:** Se incorporan la metáfora organísmica (Margulis, Ecosalud) y la analogía del vivario/pecera (Forrester, Meadows), con ilustración científica generada para media diapositiva en la diapositiva 3.
2. **Descomposición de la distribución conjunta:** Se formaliza el DAG como la regla de factorización $P(X,Y,Z) = P(X)P(Z|X)P(Y|X,Z)$, enlazando estructura gráfica y reducción de parámetros.
3. **Redes Bayesianas Dinámicas (DBN):** Se ilustra el desdoblamiento temporal ($t_0 \to t_1$) para bucles de retroalimentación con figura evocativa en la diapositiva 12.
4. **Infraestructura en Python:** Implementación del script generador `presentaciones/generar-presentacion-v4.py` en `python-pptx`, con paleta de colores institucional, formas vectoriales, tabla CPT nativa y notas completas para el facilitador.

Verificación ejecutada: `presentaciones/verificar-v4.py` validó 14 diapositivas, 4 imágenes bajo límites de tamaño, 83 formas nativas, normalización de tabla CPT (sumas = 1.0) y presencia de notas y respuestas esperadas con código 0.

## B026 — Ilustraciones científicas en español para la presentación v4

Fecha de registro: 2026-10-09. Prompt: P043 (en `prompts/miguel.md`). Rama: `miguel/actualizacion-presentacion`.

Se generan y preservan versiones en español de las cuatro ilustraciones científicas del deck v4 en `presentaciones/img/`:
1. **Portada (`portada_integridad_redes_es.jpg`):** Título y nodos rotulados en español con las señales y procesos ecosistémicos.
2. **Pecera y microcosmos (`sistemico_pecera_microcosmos_es.jpg`):** Títulos, llamadas y ciclos de nutrientes (fotosíntesis, amonio, nitritos, nitratos, biofiltración) en español.
3. **Mapa de México con malla ráster (`mapa_mexico_pixeles_iie_es.jpg`):** Leyenda de biomas y cuadrícula ampliada en español.
4. **Redes dinámicas DBN (`dbn_temporal_transition_es.jpg`):** Estados temporales ($t_0 \to t_1$), arcos de transición y persistencia en español.

Se actualiza `presentaciones/generar-presentacion-v4.py` para integrar estas figuras en español en `output/Introduccion-iie3t-redes-bayesianas-v4.pptx`, conservando las versiones originales. Verificación: `presentaciones/verificar-v4.py` completado con código 0 (14 diapositivas, 4 figuras, 1 tabla CPT, 14 notas de orador).

## B027 — Incorporación de arcos vectoriales y tipografía matemática estilizada

Fecha de registro: 2026-10-09. Prompt: P044 (en `prompts/miguel.md`). Rama: `miguel/actualizacion-presentacion`.

Verificación: `presentaciones/verificar-v4.py` validó 14 diapositivas, 4 imágenes, 88 formas, 11 conectores (3 discontinuos), tabla CPT y 14 notas con código 0.

## B028 — Homologación del tratamiento tentativo del arco X -> Z conforme a v3 (D14)

Fecha de registro: 2026-10-09. Prompt: P045 (en `prompts/miguel.md`). Rama: `miguel/actualizacion-presentacion`.

Se inspecciona `output/Introduccion-iie3t-redes-bayesianas-v3.pptx` para contrastar y preservar el acuerdo didáctico sobre el arco contextual $X \to Z$:
1. **Representación visual:** Se mantiene el trazo discontinuo en las diapositivas 5, 9 y 11 ($X \dashrightarrow Z$, $X_i \dashrightarrow Z_i$, $X_j \dashrightarrow Z_{ij}$) y la leyenda explícita de relación en evaluación.
2. **Notas del presentador:** Se integran literalmente en las notas de las diapositivas 5, 9 y 11 los argumentos conceptuales del acuerdo del equipo: la línea discontinua es incertidumbre estructural y no un tipo adicional de probabilidad; cada modelo formal debe decidir si lo incluye o excluye; y se reserva el contraste de modelos para la actividad posterior tras estudiar separación-d e identificabilidad.

## B029 — Trazo discontinuo DrawingML, ajuste tipográfico y eliminación de puntos finales en títulos

Fecha de registro: 2026-10-09. Prompt: P046 (en `prompts/miguel.md`). Rama: `miguel/actualizacion-presentacion`.

Se realizan los ajustes solicitados sobre `presentaciones/generar-presentacion-v4.py` y el deck final `output/Introduccion-iie3t-redes-bayesianas-v4.pptx`:
1. **Trazo discontinuo en DrawingML:** Se corrige el orden de serialización OpenXML en `add_arrow()`, insertando `<a:prstDash val="dash"/>` antes de `<a:tailEnd>`. Esto garantiza que PowerPoint interprete y dibuje con total claridad el trazo punteado/discontinuo en los arcos de hipótesis tentativa ($X \dashrightarrow Z$, $X_i \dashrightarrow Z_i$, $X_j \dashrightarrow Z_{ij}$) en las diapositivas 5, 9 y 11.
2. **Eliminación de puntos finales en títulos y lemas:** Se revisan y limpian sistemáticamente todos los títulos de diapositivas, subtítulos, lemas y encabezados de tarjetas y recuadros en las 14 diapositivas, suprimiendo los puntos finales.
3. **Control de desbordamiento de texto:** Se recalibran márgenes, interlineados (`space_before=Pt(3..6)`), alturas de tarjetas y tamaños de fuente en las diapositivas 2, 4, 6, 8, 10, 11, 13 y 14, asegurando que todo el contenido quede holgadamente contenido dentro de sus formas contenedoras.

Verificación: `presentaciones/verificar-v4.py` completado con código 0 (14 diapositivas, 4 ilustraciones científicas en español, 88 formas nativas, 11 conectores vectoriales con 3 flechas discontinuas, 1 tabla CPT normalizada, 14 notas de orador). Verificación de políticas con `scripts/check_repo.py` exitosa (125 archivos verificados, código 0).











## B030 — Sincronización y conciliación de registros tras Antigravity

Fecha de registro: 2026-10-09. Prompt: P-ME-001 en prompts/miguel.md. Se reserva B025–B029 para los hitos ya existentes en la rama de presentación.

Pull fast-forward correcto de 7fc828c a 2e485d3; se reciben 87fa876 (apertura del blog) y 2e485d3 (colaboración y ramas). Se consulta origin/miguel/actualizacion-presentacion en 6556556: v4, ilustraciones y registros propios. Los dos scripts y ocho imágenes locales coinciden con la rama remota; se preservan sin reemplazarlos ni incorporarlos a main. Se crea miguel/revision-registros desde main actualizado para este encargo, conforme a la política nueva.

Se actualizan README, ENVIRONMENT, PLAN, guía de prompts y guía de presentación, y se añade D20. Se distingue contenido integrado, trabajo en rama y artefactos locales. El histórico P001–P028 permanece local, sin borrarlo ni duplicarlo en los prompts nuevos; se documenta que ahora aparece sin seguimiento porque la exclusión se retiró en el remoto. No se ejecuta migración indiscriminada de transcripciones privadas.

Comprobaciones observadas: verificar-v4.py termina con código 0 (14 diapositivas, 4 imágenes, 88 formas, 11 conectores, 3 discontinuos, una tabla normalizada y 14 notas); check_site.py confirma 17 páginas y límites de publicación; cuatro pruebas unittest de política pasan. Un examen adicional de fragmentos HTML detecta un enlace roto en temas.html hacia la sección antigua de Empieza aquí. Se registran ese pendiente y los límites conceptuales/visuales en D20 y PLAN. No se reejecutó el render completo, el generador v4 ni las pruebas científicas R; las ejecuciones anteriores de B023–B029 no se presentan como propias. Sin cambios a fuentes docentes, PPTX o imágenes; sin commit, push ni fusión.


## B031 — Pull de la rama de presentación y conservación de registros locales

Fecha de registro: 2026-10-09. Prompt: P-ME-002.

Se actualiza miguel/revision-registros mediante git pull --ff-only origin miguel/actualizacion-presentacion, de 2e485d3 a bca5a48. El nuevo commit respecto de 6556556 registra P047. Quedan recibidos también los commits de v4, los registros B025–B029 y P040–P047. main permanece en 2e485d3; no se integra a la rama de publicación.

Los cambios documentales locales se resguardaron en stash antes del pull y se recuperaron. Se resolvieron conflictos de adición en PLAN, guía de presentación y prompts/miguel conservando ambas series de entradas. Los scripts e imágenes antes sin seguimiento coinciden con los recibidos; se cotejó también la conservación del histórico local PROMPTS.md. Se mantiene el stash como respaldo. Sin commit ni push; no se repiten pruebas de presentación porque el commit nuevo solo añade un registro de prompt.

## B032 — Propuesta propia de presentación v5

Fecha de registro: 2026-10-09. Prompt: P-ME-003. Rama: `miguel/presentacion-v5`, creada desde el estado sincronizado en bca5a48 y conservando los cambios documentales pendientes.

Se produce `output/Introduccion-iie3t-redes-bayesianas-v5-final.pptx` con 16 diapositivas, fuente `presentaciones/crear-introduccion-v5.mjs` y verificador `presentaciones/verificar-v5.py`. Los roles didacta y revisor se aplican en esta conversación. La propuesta parte de v3, usa un caso conductor de dos bosques, muestra una actualización bayesiana hipotética y termina con actividad y cosecha de ideas. Se reutilizan portada existente y mapa original 2018; no se generan ilustraciones nuevas. Se documentan alcance y decisiones en D21 y en la guía de presentación.

Se renderizan y revisan las 16 diapositivas. Se corrigen posición de etiquetas y puntas de flechas, se explicitan ambos pesos conjuntos de Bayes y se hace autocontenida la pregunta final; se reexporta y se inspeccionan las cinco diapositivas modificadas. El finalizador informa paquete y geometría sin hallazgos, Arial conforme y reimportación de 16 diapositivas. Node devuelve código 1 tras terminar recibo y renders, sin diagnóstico adicional; se registra esa anomalía de cierre. La verificación independiente termina con código 0: 13 conectores anclados, tres discontinuos, tres tablas, posterior [0.8, 0.2], imágenes originales preservadas y 16 notas. SHA256 final: `0fc6b2f891d64b9dc48326c0758cb44fd5da71046bbab4c9cec7a847f5baca46`. No se prueba en PowerPoint nativo ni se valida empíricamente el modelo. No se modifica v4 ni se publica el material; sin commit ni push.

## B033 — Historia creativa y revisión de la apertura

Fecha de registro: 2026-10-09. Prompt: P-ME-004. Se incorpora como relato retrospectivo de Miguel la evolución de «Empieza aquí»: salud y pensamiento sistémico, conjunta y DAG, puente a DBNs, exclusión provisional de resiliencia y recordatorio bayesiano para principiantes.

Se revisa la página con los roles didacta y revisor en esta conversación, se extraen los pasajes pertinentes del DOCX y se contrastan fuentes públicas de Oikos, Murphy y Donella Meadows Project. D22 registra fuentes y propuestas. Se conserva la secuencia principal, proponiendo precisiones de alcance, causalidad, transiciones temporales y actualización de probabilidades, con fórmula opcional. Se detectan además autoría bibliográfica incorrecta y la mención de resiliencia en v5, pendiente de retirar conforme al contexto nuevo. Se confirma el enlace antiguo en blog/temas.qmd ya señalado en D20. Solo se actualizan registros; blog y PPTX sin modificaciones, sin render ni pruebas de ejecución porque el encargo es una revisión de contenido. Sin commit ni push.

## B034 — Blog y presentación revisados para discusión con Octavio

Fecha de registro: 2026-10-09. Prompt: P-ME-005. Rama: `miguel/presentacion-v5`. Se aplican los ajustes aceptados de D22 a `blog/empieza-aqui.qmd` y al generador v5; se corrige el enlace de `blog/temas.qmd`. Se conserva el PPTX anterior y se entrega `output/Introduccion-iie3t-redes-bayesianas-v5-revisada.pptx` (SHA256 `a245f321e9c2b3860ee91cb6779b9f1e08fc3a2c633c389b256dd9d8c1712309`).

`scripts/site.py check` termina con código 0: renv consistente, dependencias Python sin conflictos y 17 páginas renderizadas con verificación de enlaces y límites de publicación. R emite advertencias de configuración regional sin impedir la ejecución. Se prueba el HTML servido solo en 127.0.0.1 con Edge automatizado: ambos desplegables comienzan cerrados, se abren y el enlace del catálogo llega a la sección correcta; se inspeccionan capturas de la apertura y los desplegables. La herramienta de navegador integrada no inició por un error local de recursos; se usó Edge instalado. Una comprobación HTML inicial asumió destinos por ID y contó el menú; se sustituyó por la prueba funcional de los desplegables reales, que usan selectores de clase.

Se renderizan las 16 diapositivas; se inspeccionan las cuatro que cambiaron visualmente y se comprueba identidad de los otros doce PNG. Finalizador sin hallazgos y verificador independiente con código 0: tablas normalizadas, posterior [0.8, 0.2], 13 conectores anclados, tres discontinuos, imágenes originales y 16 notas. Persiste la anomalía Node de código 1 después de completar recibo y renders, sin error diagnóstico. No se prueba en PowerPoint nativo. Fuentes y HTML permanecen como cambios locales de la rama, sin commit, push ni publicación remota.


## B035 — Valoración de referencias aportadas sobre Margulis

Fecha de registro: 2026-10-09. Prompt: P-ME-006. Se revisan las cuatro referencias con alcance de acceso explícito en D23. Se recomienda O’Malley para el legado conceptual y Koide para ejemplos ecológicos; Miller y colaboradores y Suárez quedan como lecturas de profundización. Se distingue apoyo a una perspectiva relacional de atribución directa a Margulis y de validación del modelo IIE. Solo registros actualizados, sin cambios al blog/PPTX ni nuevas comprobaciones de render.


## B036 — Incorporación de Margulis con apoyo bibliográfico

Fecha de registro: 2026-10-09. Prompt: P-ME-007. Rama: `miguel/presentacion-v5`. Se añade al blog el párrafo acordado sobre asociaciones simbióticas, con O’Malley (2017) y Koide (2023), referencias completas y ajuste de la función de la reseña de Eguiarte. La diapositiva 3 y sus notas incorporan el mismo puente conceptual. Se conserva la portada y el total de 16 diapositivas.

Entregable: `output/Introduccion-iie3t-redes-bayesianas-v5-revisada-margulis.pptx`, SHA256 `5b239b1bff5eacd671f3ddc38264231bb6af51dcdb2171af1c6bc8c29b3f9e2c`. Finalizador sin hallazgos; verificador independiente código 0; 16 renders, inspección visual de la diapositiva 3 e identidad binaria de los otros quince PNG respecto a la revisión anterior. Se mantiene el cierre Node con código 1 tras completar recibo y renders; no se afirma prueba en PowerPoint nativo.

`scripts/site.py render` termina con código 0, reejecuta R/Python y verifica 17 páginas, enlaces locales y límites de publicación. Se reinicia el servidor local y se comprueban con Edge los desplegables y la navegación; se inspecciona la apertura renderizada. No se repite la auditoría del entorno porque no cambian dependencias. Registros actualizados; sin commit, push ni publicación remota.


## B037 — Figuras de pecera y transición temporal

Fecha de registro: 2026-10-09. Prompt: P-ME-008. Rama: `miguel/presentacion-v5`. Se incorporan imágenes existentes a las diapositivas 5 (cuatro zonas) y 13 (esquema editable arriba, figura abajo). La ilustración temporal tiene rótulos y arcos inconsistentes con el acuerdo IIE-3T; se conserva por solicitud del usuario, con leyenda de ilustración y límites detallados en notas.

Entregable: `output/Introduccion-iie3t-redes-bayesianas-v5-ilustrada-final.pptx`, SHA256 `cbca85a9329737d6789644f0c3156d5a40bd13addfe34662a653f86eac0c5bb0`. Se renderizan 16 diapositivas y revisan las dos modificadas; se corrige un salto de línea de subíndices en la 13. Finalizador sin hallazgos y verificador propio con código 0: cuatro imágenes preservadas, tres tablas, 13 conectores anclados, tres discontinuos y posterior correcta. Las otras catorce diapositivas no cambian visualmente respecto a v5 con Margulis. Se mantiene el cierre Node con código 1 tras completar productos; sin prueba en PowerPoint nativo. Blog sin cambios, no requiere render. Sin commit ni push.


## B038 — Nueva ilustración temporal integrada

Fecha de registro: 2026-10-09. Prompt: P-ME-009. Rama: `miguel/presentacion-v5`. Se aplica el rol de ilustrador mediante image_gen y se conserva imagen y prompt en `presentaciones/img/`. Nueva diapositiva 13 con escenas ecológicas a todo el ancho y notación temporal nativa; se retira del deck la imagen anterior sin eliminarla del proyecto.

Entregable: `output/Introduccion-iie3t-redes-bayesianas-v5-dbn-nueva.pptx`, SHA256 `8a21e5d4d19fc525c479007626469bcbd77b2ec79c50253e99d7d7d9f5270821`. Se renderizan las 16 páginas, se inspecciona la 13 y se comprueba identidad binaria de los otros quince PNG. Finalizador sin hallazgos; verificador independiente termina con código 0: cuatro imágenes preservadas, tres tablas normalizadas y 13 conectores adheridos. Persiste el cierre Node con código 1 después de completar productos, sin diagnóstico adicional. No se prueba en PowerPoint nativo. Blog sin cambios; sin commit ni push.


## B039 — Preparación de commit y push de la propuesta v5

Fecha de registro: 2026-10-09. Prompt: P-ME-010. Rama: `miguel/presentacion-v5`. Se reúne el trabajo desde B030: conciliación documental, apertura del blog revisada, fuentes de v5, ilustración nueva y registros. Se incluyen fuentes y salida HTML; PPTX y el histórico local PROMPTS.md quedan fuera conforme al alcance y las políticas ya documentados.

Verificador v5 y cuatro pruebas de política pasan. Se ejecuta de nuevo `scripts/site.py check` antes del commit: dependencias consistentes y render completo. El render reejecuta resultados estocásticos del ejemplo climático; también aparecen diferencias de representación de caracteres asociadas a las advertencias regionales de R, sin cambio de fuentes científicas. El push solicitado se dirige a esta rama, sin integración a main. La comprobación del índice se ejecuta después de seleccionar los archivos.


## B040 — Consolidación del nombre de v5

Fecha de registro: 2026-10-09. Prompt: P-ME-011. Miguel informa limpieza de variantes intermedias y renombrado a `output/Introduccion-iie3t-redes-bayesianas-v5.pptx`. El SHA256 coincide con B038 (`8a21e5d4d19fc525c479007626469bcbd77b2ec79c50253e99d7d7d9f5270821`): contenido idéntico a la entrega final. Se actualizan rutas predeterminadas de generador y verificador, guía y estado actual del plan; se preservan referencias históricas. Verificador v5 termina con código 0. No se genera, elimina ni modifica ningún PPTX. Sin nuevo commit ni push.


## B041 — Actividad previa Preparar tu proyecto

Fecha de registro: 2026-10-09. Prompt: P-ME-012. Se desarrolla la propuesta de Octavio en `blog/preparar-proyecto.qmd`: copia de los tres documentos existentes, elección libre de base agéntica, primer encargo breve y comprobación de continuidad en conversación nueva. Se mantiene la preparación técnica de R/Python para cuando sea necesaria. Se añade navegación y enlaces desde portada, apertura, catálogo y primera sesión; README de la plantilla aclarado. El prompt didáctico fue redactado por Codex y queda conservado en la entrada pública.

Render completo con `scripts/site.py render`, código 0: 18 páginas y límites de publicación verificados. Cuatro pruebas de política pasan. Prueba en Edge: menú abre la página, prompt presente, enlace a plantilla correcto; vista de 390 px sin desbordamiento horizontal. Inspección visual de cabecera y encargo. No se afirma prueba real con participantes ni compatibilidad de plataformas específicas. Registros D25 y PLAN actualizados. Sin cambios al PPTX, commit o push.

## B042 — Verificación remota y preparación de integración a main

Fecha de registro: 2026-10-09. Prompt: P-ME-013. GitHub API muestra tres ramas (main y dos de Miguel), ningún pull request y la incorporación de Maqueo como colaborador, sin contribuciones publicadas suyas. Fetch y autores de commits remotos concuerdan. La comprobación no cubre trabajo local no publicado. Miguel autoriza excepcionalmente merge y push a main.

Se reúnen B040–B041 y los registros de esta decisión en la rama miguel/presentacion-v5. scripts/site.py check termina con código 0: entorno consistente, render completo de 18 páginas, enlaces y límites de publicación correctos; R conserva advertencias regionales ya conocidas. Verificador v5 y cuatro pruebas de política pasan. Se prepara commit e integración; el resultado remoto quedará identificado por el historial Git. PPTX local e histórico PROMPTS.md permanecen fuera del índice. No se afirma despliegue Netlify comprobado ni validación con participantes.

## B043 — Zotero en directivas, preparación y biblioteca compartida

Fecha de registro: 2026-10-09. Prompts: P-ME-014 y P-ME-015. Rama: miguel/zotero-preparacion. Se añade el registro bibliográfico con Zotero a AGENTS, README y entorno; guía pública enlazada desde preparación, temas y reproducibilidad; campos bibliográficos en la plantilla. Cliente Python de lectura sin dependencias adicionales: estado, grupos, colecciones, búsqueda acotada y exportación seleccionada sin sobrescritura.

Zotero 9.0.3 instalado. Se cerró la aplicación normalmente, habilitó la API mediante el helper del plugin con copia de seguridad de preferencias y volvió a abrir. El helper no conectaba por el proxy; la consulta directa de loopback responde con API 3. Se revisaron nombres de colecciones y grupos, sin adjuntos ni texto completo. Grupo privado Seminario IIE-3T creado en web (6712171), propietario Miguel, un miembro; edición de metadatos para miembros y almacenamiento de adjuntos desactivado. Colección Seminario (JGFMANF9) creada; grupo y colección recuperados por API local tras sincronización. Búsqueda real de integridad en esa colección vacía devuelve cero resultados; no constituye prueba con bibliografía poblada. Exportación verificada con respuestas simuladas, sin importar ni exportar fuentes personales reales.

Validación: diez pruebas pasan; scripts/site.py check termina con código 0 y verifica 19 páginas. Se comprueba navegación desde preparación y apertura del desplegable; revisión visual detecta una línea larga en el prompt, corregida en la fuente y renderizada de nuevo con Quarto; check_site.py pasa tras ese ajuste. Advertencias regionales de R ya conocidas. No hay prueba con participantes. Pendientes: cuenta Zotero e incorporación de Octavio, selección y exportación bibliográfica inicial. Sin commit, push ni nueva integración a main.

## B044 — Invitación a Octavio enviada

Fecha de registro: 2026-10-09. Prompt: P-ME-016. Miguel informa que ya envió al correo de Octavio la invitación al grupo Zotero. Se actualizan el estado bibliográfico y el plan: envío realizado por Miguel; aceptación y acceso pendientes de confirmación. No se consultó la membresía remota ni se envió otra invitación. Sin cambios al blog, commit o push.

## B045 — Prueba de la clave de Zotero web

Fecha de registro: 2026-10-09. Prompts: P-ME-017 y P-ME-018. Se recuperó exclusivamente la credencial genérica zotero/seminario-iie3t del almacén Windows mediante CredReadW, en memoria, sin imprimirla ni escribirla al repositorio. Prueba HTTPS GET con cabecera de autenticación y redirecciones rechazadas: keys/current, grupo 6712171, colección JGFMANF9 y listado acotado de ítems. Las cuatro respuestas fueron HTTP 200; colección Seminario vacía (Total-Results 0). No se ejecutaron escrituras remotas.

El alcance devuelto por Zotero excede lo previsto: biblioteca personal con lectura, archivos, notas y escritura; todos los grupos con lectura/escritura; permiso individual adicional para 6712174, distinto del grupo del seminario 6712171. Se informa a Miguel; no se cambian permisos ni se consultan contenidos ajenos al seminario. Pendiente acotar la clave al grupo correcto. Esta prueba puntual no convierte el cliente local en cliente web ni acredita funcionamiento de escrituras. Sin commit o push.

## B046 — Clave acotada al grupo y primera referencia visible

Fecha de registro: 2026-10-09. Prompt: P-ME-019. Nueva recuperación de la credencial Windows en memoria y cinco consultas HTTPS GET, todas HTTP 200. keys/current devuelve únicamente acceso al grupo 6712171, con lectura y escritura; ya no devuelve permisos para biblioteca personal ni todos los grupos. No se probaron escrituras.

La biblioteca del grupo contiene un registro de tipo book, clave 2YDDZ2NC: «La academia movilizada  en defensa de la vida (Una experiencia mexicana)». Se recuperaron solo metadatos. La lista de colecciones del registro está vacía: todavía no pertenece a Seminario (JGFMANF9), cuyo listado devuelve cero ítems. No se movió ni modificó la referencia, no se consultaron adjuntos y no se copió la clave a archivos. Comprobación bibliográfica de contenido y exportación siguen pendientes.

## B047 — Rol bibliotecario y guía de uso en la plantilla

Fecha de registro: 2026-10-09. Prompts: P-ME-020 y P-ME-021. Se define Bibliotecario científico en AGENTS, con propósito, responsabilidades, modo de invocación, entrega, aceptación y límites. Actúa por defecto en esta conversación; no se crea otro agente. Se distingue su comprobación bibliográfica del juicio conceptual del revisor y la decisión formativa del didacta. Los encargos de incorporación al destino ya definido no requieren confirmación repetida; se comprueba el resultado por lectura posterior.

La guía de la plantilla conserva sus tres archivos y añade una explicación autocontenida con encargo breve adaptable a cualquier biblioteca y base agéntica. Distingue metadatos y lectura; exige declarar acceso real y no simular incorporaciones. Ejemplos de encargo redactados por Codex y conservados en AGENTS y plantilla-participantes/README.md. Revisión documental de coherencia y git diff --check; sin cambios al código, al blog renderizado ni a Zotero. No se ejecutan pruebas de software para este ajuste documental. Sin commit ni push.

## B048 — Referencias de la apertura incorporadas a Zotero

Fecha de registro: 2026-10-10. Prompt: P-ME-022. Rol bibliotecario aplicado a blog/empieza-aqui.qmd. Se cotejan artículos con Crossref, reseña y recurso sistémico con sus sitios, Murphy con portada de PDF, y libro con catálogo UNAM y encabezado del DOCX proporcionado. No se atribuye lectura completa. Manuscrito de teoría y SVG se registran separadamente como materiales del equipo con datos pendientes explícitos.

La consulta fresca de la biblioteca encontró el libro de Ecosalud EVEQAYRN ya incorporado por otra acción; se conservó su edición electrónica y se añadió únicamente la pertenencia a Seminario mediante PATCH con control de versión. Se crearon siete registros mediante POST con token de escritura, sin fallos individuales. GET posterior confirma los ocho registros y colección JGFMANF9 del grupo 6712171. Claves y procedencia en bibliografia/README.md. Clave API recuperada del almacén Windows solo en memoria; sin documentos adjuntos ni modificaciones a registros ajenos al encargo. No se exportó BibTeX ni se modificó el blog. Revisión de diferencias sin errores de espacios; sin commit o push.

## B049 — Preparación de commit y push de Zotero y bibliotecario

Fecha de registro: 2026-10-10. Prompt: P-ME-023. Rama: miguel/zotero-preparacion. Git fetch y API de GitHub muestran main y dos ramas publicadas de Miguel, sin pull requests abiertos ni commits de otros autores en referencias remotas. Octavio (Maqueo) figura únicamente en el evento de incorporación al repositorio; no se infiere ausencia de trabajo local no publicado.

Se reúne B043–B048: directivas, rol bibliotecario, preparación y plantilla, cliente de lectura local, pruebas y registro de referencias del grupo. scripts/site.py check termina con código 0: entorno consistente y 19 páginas verificadas; permanecen las advertencias regionales conocidas de R. Diez pruebas pasan. Se prepara el índice para control de tamaño y patrones de credenciales antes del commit. La entrega solicitada se dirige a la rama actual; main queda sin integración. El histórico local PROMPTS.md, los auxiliares de .local y las credenciales de Windows no se incorporan. El resultado del commit y push queda identificado en el historial Git.

## B050 — Pull request de preparación bibliográfica

Fecha de registro: 2026-10-10. Prompt: P-ME-024. Commit funcional b696750 publicado en miguel/zotero-preparacion. Tras fetch y consulta de GitHub, sin pull requests abiertos y con la rama adelantada respecto a main, se crea el PR #1: https://github.com/equihuam/Seminario-IIE-3T/pull/1. Incluye resumen, comprobaciones de B049 y límites del cliente y del catálogo. Se propone integrar a main; no se realiza la fusión. Esta actualización añade únicamente el registro de la solicitud y del resultado.

## B051 — Aclaración sobre la API local y el navegador

Fecha de registro: 2026-10-10. Prompt: P-ME-025. Tras integrar el PR #1, se crea miguel/aclaracion-api-local desde origin/main. La guía de Zotero precisa que la dirección local se consulta con programas o herramientas del asistente, y que ERR_EMPTY_RESPONSE en el navegador no demuestra que la API esté caída. Se remite al encargo del paso 3 y a Zotero de escritorio o web para consulta visual. Diagnóstico previo en Zotero 9.0.3: GET normal devuelve 200; cambiar solo User-Agent a Mozilla/5.0 reproduce el cierre de conexión. No se modificaron preferencias ni biblioteca. Se actualiza fecha del material y se regenera el blog: scripts/site.py check termina correctamente, con 19 páginas, enlaces y límites de publicación verificados; persisten advertencias regionales conocidas de R. Cambio local, sin commit ni publicación.

## B052 — Favicon de tres capas

Fecha de registro: 2026-10-10. Prompt: P-ME-026. Rol ilustrador aplicado en esta conversación. Se crea blog/img/favicon.svg: emblema vectorial de tres capas, verde, ocre y azul sobre verde oscuro, sin texto ni flechas. Es un identificador visual, no un diagrama causal; se preserva el SVG canónico del equipo. Diseño mediante SVG editable, sin generación raster ni dependencias adicionales. Se incorpora a website.favicon y a los recursos explícitos de Quarto. Revisión visual del SVG en navegador local; scripts/site.py check correcto (19 páginas), con enlace de favicon y archivo comprobados en todas ellas. Registros y salida renderizada actualizados en miguel/aclaracion-api-local, junto con B051; sin commit ni publicación.

## B053 — Entrega de aclaración Zotero y favicon

Fecha de registro: 2026-10-10. Prompt: P-ME-027. Se prepara commit, push y PR de miguel/aclaracion-api-local hacia main con B051 y B052, fuentes, SVG y blog renderizado. Fetch confirma que la base sigue siendo fc70f82. Se conservan las verificaciones del último render correcto (19 páginas) y la comprobación de enlaces del favicon; desde entonces solo se añaden registros. El índice se revisa antes del commit. El histórico local PROMPTS.md permanece excluido. El commit y la solicitud de integración quedarán identificados en Git/GitHub; no se autoriza ni realiza la fusión en este encargo.

## B054 — Recomendación de ficha de usos de Zotero con IA

Fecha de registro: 2026-10-10. Prompt: P-ME-028. Consulta documental de README, PLAN, guía bibliográfica, actividad de Zotero, criterios de calidad y protocolo del semillero; habilidad Zotero aplicada como referencia de capacidades, sin operar la biblioteca. Se recomienda en la conversación una ficha visual de una página con seis casos, un encargo común y comprobaciones de resultado. Valoración didáctica: organizar por tarea y producto, con detalles operativos en la guía. Valoración conceptual: separar descubrimiento externo de búsqueda en biblioteca, metadatos de lectura, notas de anotaciones y citas textuales de vínculos gestionados por un complemento.

Documentación oficial consultada: https://www.zotero.org/support/pdf_reader, https://www.zotero.org/support/dev/web_api/v3/local_api y https://www.zotero.org/support/word_processor_integration. La documentación actual describe escritura local en Zotero 10+, sin acreditar esa versión ni esa capacidad en el equipo del participante. La incorporación web está documentada en B048; anotación asistida y flujo completo de citas quedan por probar. Propuesta pendiente de decisión docente, sin infografía generada, ficha publicada, cambios en Zotero ni nuevas pruebas de API. Solo se añaden estos registros; no se modifica ni regenera el blog.


## B055 — Lectura de la colección personal y prueba de acceso a PDF/notas

Fecha de registro: 2026-10-10. Prompt: P-ME-029. Exploración autorizada de lectura mediante API local, sin usar la credencial web ni modificar permisos o registros. El helper Zotero status --json confirma Zotero 9.0.3, API v3 activa y HTTP 200. Colección personal Seminario IIE-3T, S8PYHUIY: ocho referencias. Se identificó el artículo de O’Malley (2017), L8KMZQZM, con PDF LVU9SDLC: texto indexado recuperable, 8/8 páginas y 58442 caracteres; solo se examinó una muestra inicial, sin declarar lectura completa. La consulta de hijos del PDF devuelve cero anotaciones. La nota M6DQ662D está asociada al manuscrito W8EYKPTV, no al artículo.

Lectura estructural del PDF con pypdf del runtime incluido: ocho páginas, 319 enlaces y ningún comentario incrustado. pypdf no está instalado en .venv; no se cambiaron dependencias. No se copió el PDF ni el texto completo al repositorio. Recomendación: crear manualmente un resaltado con comentario en el lector de Zotero y verificar luego su recuperación, localización y síntesis asistida; guardar notas mediante API sería una prueba posterior con escritura explícitamente autorizada. Documentación oficial consultada: grupos y API web v3 de Zotero. Los permisos web personales no son necesarios para esta lectura local; los grupos públicos abiertos no comparten archivos, mientras que los privados y públicos cerrados pueden hacerlo según configuración. El grupo del seminario figura en los registros previos como privado sin almacenamiento; no se volvió a verificar su configuración web. Sin cambios al blog, commit ni push.


## B056 — Anotaciones recuperadas y resaltado rojo creado en el grupo

Fecha de registro: 2026-10-10. Prompt: P-ME-030. Zotero 9.0.3 responde localmente. La API local devolvió cero hijos del adjunto, pero la API web recuperó dos anotaciones sincronizadas en UUYYWPBE: ZENZ29T4 (subrayado con comentario) y DUT3QAAB (nota en página 1). Esta discrepancia impide interpretar la lista local vacía como ausencia de anotaciones en la biblioteca web.

El PDF del grupo contiene O’Malley (2017), aunque está adjunto al registro de Koide 3EVAMBAP y tiene su nombre. No se corrigió esa asociación fuera del encargo. pdfplumber encontró una coincidencia exacta de la frase solicitada en la página 1, encabezado de sección 2; coordenadas PDF [312.690,198.877,497.270,206.848]. Previsualización local renderizada y examinada: rectángulo sobre la frase correcta. Se obtuvo la plantilla oficial de annotation/highlight mediante API y se creó V79697SC, rojo #ff6666, mediante POST autorizado al grupo 6712171. GET individual posterior comprueba texto, tipo, color y adjunto; listado posterior contiene tres anotaciones y conserva las dos previas. Credencial del almacén Windows usada solo en memoria. No se alteró el PDF binario ni la biblioteca personal. Pendiente comprobar visualmente el resultado dentro del lector de escritorio tras sincronización; la previsualización local no equivale a esa comprobación. Sin commit ni push.


## B057 — Confirmación visual humana y concordancia tras mover el adjunto

Fecha de registro: 2026-10-10. Prompt: P-ME-031. Miguel confirma que el resaltado se ve exactamente como lo solicitó y comunica que movió el PDF al registro correcto. Dos GET web verifican que UUYYWPBE conserva su clave y ahora depende de O’Malley 6MWQ9EI4; V79697SC conserva clave y vínculo al mismo adjunto. El nombre del archivo aún menciona Koide. No se modifica Zotero. Se propone mantenimiento bibliográfico de concordancia entre biblioteca, claves de ítem/adjunto/anotación, identificador de obra y claves de cita, con resolución explícita de coincidencias ambiguas. No se implementa automatización ni se autoriza una reparación general por esta consulta.


## B058 — Ficha visual Zotero + IA

Fecha de registro: 2026-10-10. Prompts: P-ME-028–P-ME-033. Se entrega una ficha A4 de siete casos con encargo común, tareas y comprobaciones, incorporando la revisión de adjuntos/metadatos y la concordancia de citas. Fuente editable y generador en bibliografia/ficha-zotero; PDF/PNG en output/pdf. Roles didacta, bibliotecario e ilustrador aplicados en esta conversación; revisión conceptual propia, no independiente. Habilidad PDF usada para generación y revisión.

Ejecutado generar.py con Python del runtime Codex 26.1007.11041: PDF de una página, límites de todos los caracteres correctos, PNG renderizado con pdfplumber y examinado visualmente sin recortes ni superposiciones. SVG contiene texto editable y comparte coordenadas con PDF; su apariencia en otros editores depende de las fuentes disponibles. No se alteran dependencias de .venv ni Zotero. Fuentes y reconstrucción en README del artefacto. No se modifica el blog ni se ejecuta su render; sin commit, push ni publicación. Pendiente valoración con participantes.


## B059 — Propuesta de ícono matemático-bayesiano-socioecosistémico

Fecha de registro: 2026-10-10. Prompt: P-ME-034. Rol ilustrador aplicado en esta conversación. Propuesta SVG editable en img/identidad/seminario-icono-propuesta.svg: distribución esquemática, comunidad humana y hoja en tres nodos vinculados sin flechas. Identidad temática, no DAG ni sustitución de las capas del modelo. Composición ampliada explica la posterior mediante p(θ | datos). PNG 512 y reducción 64, más presentación del concepto, en output/identidad; rasterización con Sharp del runtime incluido, sin dependencias nuevas. Vista ampliada y reducción 64 examinadas: motivos distinguibles y sin recortes. README documenta significado y límites. No se modifica el SVG canónico, el favicon, el blog ni el grupo Zotero. Propuesta pendiente de elección; sin commit ni push.


## B060 — Aplicación de identidad y preparación de entrega

Fecha de registro: 2026-10-10. Prompts: P-ME-035 y P-ME-036. Identidad aprobada aplicada en blog/_quarto.yml (cabecera), blog/img/favicon.svg y ficha Zotero v1.1. Se conserva el original científico. La ficha PDF con ícono fue revisada visualmente en esta entrega. El intento de carga al grupo se interrumpió por una limitación de control de aplicaciones; Miguel comunica «Listo» al pedir la entrega, sin que se declare verificación visual adicional del grupo.

Fetch confirma PR #2 integrado en main 638a32a; se crea miguel/ficha-zotero-identidad desde esa base conservando los cambios. No hay PR abiertos en la consulta de GitHub. Diez pruebas de Python pasan. Se prepara commit de la ficha (fuente, generador, PDF y PNG), identidad, registros de exploración de Zotero y blog regenerado. PROMPTS.md histórico local y .local permanecen fuera de la entrega; no se incluyen PDFs de terceros ni credenciales. Se solicita integrar mediante PR, sin fusionar main.

Verificación final de B060: scripts/site.py check termina con código 0, 19 páginas y enlaces/límites correctos; persisten advertencias regionales conocidas de R. Se comprueba presencia de logo y favicon en las 19 páginas. Captura local de portada examinada; la consulta adicional de Playwright con selector único falló porque Quarto genera variantes clara/oscura, sin fallo del render. La comprobación documental posterior de las 19 páginas pasó. Índice sujeto al control previo al commit.

El bloqueo residual de Git se retiró tras finalizar las comprobaciones y confirmar que no había procesos Git activos. Se declara *.pdf como binario en .gitattributes para preservar el archivo generado y evitar normalización de finales de línea. El hook de pre-commit ejecuta scripts/check_repo.py sobre el índice definitivo.


## B061 — Revisión del comentario sobre acceso público a la ficha

Fecha de registro: 2026-10-10. Prompt: P-ME-037. Se consulta PR #3 y el comentario de Miguel; revisión de preparar-proyecto, recursos/zotero y temas confirma que no enlazan la ficha. Se publica respuesta autorizada, verificada por GET: https://github.com/equihuam/Seminario-IIE-3T/pull/3#issuecomment-6100252587. Propone imagen y PDF en la guía de Zotero, anuncio desde preparación y catálogo, adaptación del pie interno para versión pública y render/verificación antes de integrar. Alcance de este turno: revisión y comentario, sin modificación del blog ni fusión. Registros locales sin commit.


## B062 — Ficha pública y cierre de la revisión del PR #3

Fecha de registro: 2026-10-10. Prompts: P-ME-038 (consulta de trazabilidad) y P-ME-039 (autorización). La respuesta https://github.com/equihuam/Seminario-IIE-3T/pull/3#issuecomment-6100252587 sí quedó publicada; recuperada y cotejada antes de implementar. Atiende el comentario original de Miguel https://github.com/equihuam/Seminario-IIE-3T/pull/3#issuecomment-6100235316.

Se añade sección ficha-de-consulta en la guía Zotero con SVG visible, PDF A4 descargable, resumen textual, encargo adaptable y fuentes oficiales. Preparar proyecto y Temas anuncian el recurso. El generador produce v1.2 con pie y enlace a la guía pública; copia SVG/PDF a blog/recursos y Quarto los incorpora explícitamente. La excepción de .gitignore permite versionar solo el PDF público acordado. La publicación efectiva en producción sigue supeditada a integrar el PR; no se fusiona main.

Verificaciones observadas: generar.py ejecutado con runtime Python Codex, PDF de una página y texto dentro de límites; imagen renderizada revisada visualmente. pypdf confirma enlace público y ausencia del pie interno; SVG válido y copias públicas idénticas a sus fuentes. scripts/site.py check termina con código 0: 19 páginas, enlaces y límites correctos, con advertencias regionales conocidas de R. Prueba funcional local .local/verificar-ficha-web.cjs con Playwright/Edge: navegación desde Preparar proyecto y Temas al ancla, imagen cargada, PDF HTTP 200 con bytes idénticos y sin desbordamiento horizontal a 390 píxeles. Capturas de escritorio/móvil examinadas. El primer selector auxiliar esperaba recursos/ sin el prefijo ./ que añade Quarto; ajustado el selector, la comprobación completa pasa sin modificar el sitio. No se añaden pruebas unitarias para enlaces editoriales; se ejecuta la comprobación funcional del resultado.

Fuentes, salida renderizada, ficha regenerada y registros se entregan en el mismo PR #3 mediante commit y push. Control del índice mediante hook de pre-commit. Respuesta de cierre en GitHub enlazará el commit resultante y la vista previa. Sin credenciales, PDF de terceros ni histórico local PROMPTS.md en el índice.


## B063 — Preferencia general de impresión en Carta

Fecha de registro: 2026-10-10. Prompt: P-ME-040. Se recupera el comentario de Miguel https://github.com/equihuam/Seminario-IIE-3T/pull/3#issuecomment-6100409518: confirma la visibilidad de la ficha en el blog y solicita US Letter. Lectura del generador y enlace público confirma A4 en la ficha; búsqueda acotada identifica también A4 en blog/semillero/ficha.css y su guía operativa.

Se registra Carta / US Letter como criterio editorial por defecto en docs/CRITERIOS-DE-CALIDAD.md, con dimensiones y comprobación al 100 %, concordancia PDF/SVG/CSS/rótulos y respeto a variantes expresamente solicitadas. OPERACION-BLOG distingue estado histórico de destino acordado; PLAN conserva pendientes. Alcance: revisión y registro general, sin convertir archivos, modificar el blog, publicar comentarios en GitHub, commit ni push. No se ejecutan pruebas de render para cambios exclusivamente documentales; se revisan diferencias con git diff --check.


## B064 — Corrección de la ficha a Carta en el PR #3

Fecha de registro: 2026-10-10. Prompt: P-ME-041. Atiende https://github.com/equihuam/Seminario-IIE-3T/pull/3#issuecomment-6100409518 y continúa el criterio registrado en P-ME-040/B063. Generador adaptado a 612 × 792 puntos PDF y SVG 8.5 × 11 pulgadas; se amplían columnas y redistribuyen espacios verticales manteniendo los tamaños tipográficos. Ficha v1.3, copias públicas, PDF/PNG y documentación regenerados; enlace de descarga indica Carta / US Letter. La conversión del semillero permanece fuera de este ajuste y pendiente.

Verificación observada: generar.py produce una página, valida dimensiones y límites de caracteres; revisión visual del PDF renderizado sin recortes. Comparación de tamaños tipográficos con el PDF de HEAD confirma el mismo conjunto de tamaños. pypdf y XML confirman Carta, enlace público y copias idénticas; la salida blog/_site contiene el mismo PDF. scripts/site.py check pasa: 19 páginas, enlaces y límites correctos, con advertencias regionales conocidas de R. Prueba funcional local con Playwright pasa: navegación, SVG, descarga HTTP 200 idéntica y ausencia de desbordamiento a 390 píxeles; capturas escritorio/móvil revisadas. No se realizó impresión física. Git diff --check correcto; control del índice mediante hook antes del commit. Se actualiza el mismo PR mediante commit y push, con respuesta vinculada al comentario, sin fusionar main.

## B065 — Anotación del merge y seguimiento de pendientes

Fecha de registro: 2026-10-10. Prompt: P-ME-042. API de GitHub confirma PR #3 fusionado en eb48816e9b4ee11279f82d720a4383d77ae7186e. Consultados comentarios, revisiones, cronología y mensaje del commit: la anotación sobre textos repetitivos está en el mensaje del merge. Se conserva literalmente con su enlace en prompts/miguel.md y como TODO T001 en PLAN.md; no se infieren pasajes específicos ni se aplican recortes.

Se inicia un control ligero en PLAN.md con identificador, estado, origen, siguiente paso y criterio de cierre. T002 recoge el pendiente ya conocido del formato Carta del semillero. El registro no pretende inventariar todos los pendientes históricos. Se propone mantener aquí el seguimiento por ahora y, si se necesita asignación o discusión entre colaboradores, trasladar cada tarea a un Issue de GitHub y conservar en PLAN solo su enlace para evitar estados duplicados.

Cambios documentales locales en miguel/seguimiento-pendientes, creada desde origin/main actualizado. git diff --check correcto; no se modifica ni regenera el blog. Sin commit, push ni nuevas publicaciones en GitHub en este encargo.

## B066 — Entrega del control simple de pendientes

Fecha de registro: 2026-10-10. Prompt: P-ME-043. Miguel aprueba el sistema de PLAN.md y autoriza excepcionalmente commit y push directo a main de este registro. T001 y T002 conservan estado TODO. La entrega incluye PLAN.md, BITACORA.md y prompts/miguel.md; el histórico local PROMPTS.md queda fuera.

Verificación: fetch de origin completado; scripts/site.py check termina correctamente con las 19 páginas, enlaces locales y límites de publicación comprobados. Persisten las advertencias regionales conocidas de R. El control del índice se ejecuta mediante el hook antes del commit. Se prepara la integración por avance rápido y el push a main, sin abrir otro PR.

## B067 — Carta como tamaño y denominación de los materiales vigentes

Fecha de registro: 2026-10-10. Prompt: P-ME-044. Revisión de configuraciones de impresión, fuentes y PDF versionados: A4 seguía activo en blog/semillero/ficha.css; se cambia a letter (carta), conservando márgenes de 16 mm y letra de 11 puntos. Se simplifica el rótulo público de descarga de Zotero a «carta» y se actualizan generador, guía de la ficha y criterios editoriales. Los PDF de Zotero ya tenían dimensiones correctas y no requieren regeneración. Se preservan los prompts literales y registros históricos. T002 queda resuelto localmente, pendiente de integración; T001 conserva su alcance.

Verificación observada: scripts/site.py check pasa con 19 páginas, enlaces y límites de publicación (advertencias regionales conocidas de R). Playwright con Edge exporta I001–I004 y plantilla desde HTML regenerado usando preferCSSPageSize; pypdf y pdfplumber confirman una página de 612 × 792 puntos y texto dentro de límites en las cinco exportaciones y las tres copias versionadas del PDF Zotero. PNG de las cinco fichas examinados visualmente sin recortes ni superposiciones. Rótulo público breve comprobado en HTML. Búsqueda en fuentes SVG/QMD/Python/CSS/YAML sin configuraciones A4 ni denominación extensa restantes. No se realizó impresión física. Trabajo local en miguel/formato-carta, sin commit ni push en este encargo.

## B068 — Entrega del ajuste a carta

Fecha de registro: 2026-10-10. Prompt: P-ME-045. Se entrega el ajuste P-ME-044/B067 mediante commit, push de miguel/formato-carta y PR a main. Se conservan las comprobaciones completas del sitio y las exportaciones revisadas en B067: no cambiaron fuentes editoriales desde esas pruebas. Se excluye el cambio incidental del identificador de celda generado al ejecutar la comprobación Python. Revisión de diferencias y control del índice antes del commit. T002 queda pendiente de integración; T001 continúa TODO.

## B069 — Convención y rutina para marcas temporales

Fecha de registro: 2026-10-10. Prompt: P-ME-046. Se homogeneizan 13 avisos en portada, preparación, sesión, Zotero, catálogo, semillero y exploraciones, incluidas plantillas. Callout ámbar con ícono, título visible «Por acordar», clase marca-temporal e identificador temporal único. Se separa el estado pendiente de la atribución y las fuentes para poder retirar el aviso sin perder procedencia. OPERACION-BLOG documenta búsqueda, revisión con el equipo, registro del acuerdo, actualización del contenido, retiro y comprobación. No se retiran límites científicos por una aprobación editorial ni se declara tomada ninguna decisión pendiente.

Verificación: scripts/site.py check correcto, 19 páginas; advertencias regionales conocidas de R. Playwright/Edge comprueba 13 IDs únicos, títulos e íconos, y cajas dentro del viewport móvil de 390 píxeles. El primer control del título incluyó la etiqueta accesible «Advertencia», oculta visualmente por Quarto; se ajustó la comprobación al título visible sin eliminar accesibilidad. Se detectó desbordamiento de la página de plantilla de exploraciones y se registró T003; no se afirma que toda esa página pase la comprobación móvil. Exportaciones PDF de I001–I004 y plantilla del semillero: una página carta cada una, caracteres dentro de límites, PNG revisados visualmente. Capturas del aviso en escritorio/móvil examinadas. Sin impresión física. Cambios locales en miguel/marcas-temporales, basada en el ajuste del PR #5, sin commit ni push.

## B070 — Entrega de las marcas temporales

Fecha de registro: 2026-10-10. Prompt: P-ME-047. Se prepara commit y push de miguel/marcas-temporales y PR con base miguel/formato-carta: consulta de GitHub confirma que el PR #5 sigue abierto, por lo que esta base permite revisar únicamente las marcas temporales. Integrar primero el ajuste a carta y después dirigir esta propuesta a main. Se mantienen las verificaciones observadas en B069; no cambiaron fuentes ni salida del blog desde esas pruebas. Revisión de diferencias y control del índice antes del commit. T001 y T003 siguen pendientes.

## B071 — Diagnóstico y corrección de la ruta de integración

Fecha de registro: 2026-10-10. Prompt: P-ME-048. API GitHub confirma PR #5 fusionado en main (c449c76, 18:52:44 UTC) y PR #6 fusionado en miguel/formato-carta (ce9097f, 18:53:32 UTC). Los callouts no están en origin/main. HTTP 200 de portada y guía Zotero: sin marca-temporal; la guía ya muestra carta. El estado observado corresponde a la rama publicada; no se encontró evidencia de fallo de Netlify. La base intermedia elegida para PR #6 hizo necesario un paso adicional que no quedó completado.

Se crea miguel/publicar-marcas desde origin/main y se integra origin/miguel/formato-carta sin conflictos. Fuentes y salida de blog idénticas a las ya verificadas en B069; se comprueba el sitio generado sin repetir su render. Se prepara PR explícitamente hacia main, sin fusionarlo. T002 cerrado con enlace al PR #5; rutina editorial reforzada para comprobar la rama de destino. Revisión del índice antes de commit y entrega.

## B072 — Limpieza de ramas y rutina de cierre

Fecha de registro: 2026-10-10. Prompts: P-ME-049/P-ME-050. main actualizado por avance rápido a 3108485. Antes de borrar se consultaron las puntas remotas mediante ls-remote, se comprobó cada ancestro contra main, ausencia de PR abiertos y un único worktree; producción HTTP 200 contiene temporal-zotero. Eliminadas nueve ramas remotas integradas: aclaracion-api-local, actualizacion-presentacion, ficha-zotero-identidad, formato-carta, marcas-temporales, presentacion-v5, publicar-marcas, seguimiento-pendientes y zotero-preparacion, todas bajo miguel/. Eliminadas nueve ramas locales integradas con branch -d: las correspondientes salvo actualizacion-presentacion, más revision-registros. Fetch con prune completado; no se borraron commits ni archivos de trabajo.

Se documenta la rutina en AGENTS.md y OPERACION-BLOG.md en miguel/rutina-ramas, desde main actualizado. Se conserva PROMPTS.md local sin incorporar. Solo cambian documentos internos: no se repite el render del blog ya verificado y publicado. Revisar diferencias e índice antes de entregar mediante commit, push y PR hacia main. La rutina exige comprobar publicación y dependencias antes de borrar; no se activa borrado automático en GitHub.

## B073 — Corrección del desbordamiento móvil T003

Fecha de registro: 2026-10-10. Prompt: P-ME-051. Diagnóstico con Edge: tabla de aportaciones de unos 558 píxeles y ancho de documento de 584 en viewport de 390. Se envuelve la tabla de exploraciones en una región desplazable con nombre accesible, foco por teclado e indicación móvil; conserva columnas, contenido y tamaño de letra. La impresión recupera ancho disponible y permite partir cadenas largas. Guía operativa actualizada. No se alteran contenidos científicos ni el SVG canónico.

Verificación: scripts/site.py check correcto (19 páginas, enlaces y límites); advertencias regionales conocidas de R. Playwright/Edge confirma ancho de documento igual al viewport en 320, 390, 768 y 1280 píxeles, cuatro columnas, desplazamiento por teclado y acceso a la última celda. Ayuda visible solo en móvil, overflow visible y ancho mínimo cero de tabla bajo medio print; no se ejecutó impresión física ni exportación PDF en este encargo. Capturas móvil/escritorio examinadas. Una segunda comprobación auxiliar de retorno al inicio necesitó esperar el fin de la animación del desplazamiento por teclado antes de capturar; ajustado el script, vuelve a pasar. Se excluyen del cambio los identificadores y fechas incidentales regenerados en comprobacion-python.html y sesiones.html. T003 resuelto localmente, pendiente de integración, en miguel/t003-formato-movil; sin commit ni push.

## B074 — Entrega de la corrección T003

Fecha de registro: 2026-10-10. Prompt: P-ME-052. Se entrega la corrección documentada en B073 mediante commit, push de miguel/t003-formato-movil y PR dirigido a main. Fetch sin novedades; fuentes y salida editorial no cambiaron desde el render completo y las verificaciones funcionales de B073. Se revisan diferencias e índice antes del commit. T003 queda pendiente de integración y comprobación de producción; no se fusiona en este encargo.

## B075 — Referencia interna de colaboración mediante Git e IA

Fecha de registro: 2026-10-10. Prompt: P-ME-053. Búsqueda de fichas y guías existentes: las reglas estaban distribuidas en AGENTS.md, ENVIRONMENT.md y OPERACION-BLOG.md; no se encontró una ficha específica de Git. Se prepara guía ampliada y ficha carta de una página para Miguel y Octavio, tomando la ficha Zotero v1.3 como referencia de formato. Se conservan estrategia de ramas, permisos y rutina de cierre; se explican estado local, commit, push, PR, merge, publicación, conflictos y recuperación. Fuentes y revisión didáctica/operativa propia documentadas en la guía. README enlaza el material; no hay enlaces ni copias en blog.

Rama miguel/guia-git-ia desde main actualizado, ea0a0c9. Fetch y avance rápido comprobados; PROMPTS.md local conservado sin incorporar. Generador ejecutado con Python del runtime incluido 26.1007.11041, ReportLab y pdfplumber: PDF de una página de 612 × 792 puntos, texto dentro de márgenes; PNG del PDF revisado visualmente sin recortes ni superposiciones. SVG editable conserva textos y coordenadas. Comprobación directa de política sobre ocho archivos de entrega: tamaños y patrones conocidos correctos; destinos locales de las guías existentes. git diff --check sin errores. No se ejecutó render del blog porque no se modificaron fuentes ni salida; no se ensayaron conflictos ni ciclo PR/merge ni impresión física. Sin commit, push o publicación en este encargo; pendiente prueba de uso por los colaboradores.

## B076 — Identidad y recorrido de la ficha Git

Fecha de registro: 2026-10-10. Prompt: P-ME-054. Ficha v1.1: se incorpora el logo aprobado, el texto de recorrido propuesto por Miguel (inicio y cierre en main vigente, merge aprobado a main), flechas vectoriales y cursiva en términos ingleses. Se mantiene el recorrido en la guía ampliada y se aclara que crear una rama no exige copiar manualmente la carpeta. Nombres propios y comandos literales conservan su identificación. Generador, SVG, PDF y PNG actualizados fuera del blog.

Verificación: generador ejecutado con el mismo runtime incluido; una página carta, controles de límites de texto correctos. PNG del PDF revisado visualmente: logo, flechas y cursivas legibles, sin recortes ni superposiciones. Sin impresión física ni regeneración del blog; sin commit o push.


## B077 — Ajustes de lenguaje y acceso a main mediante PR

Fecha de registro: 2026-10-10. Prompt: P-ME-055. Ficha v1.2: texto de revisión, encabezado de reglas y párrafo final sustituidos por la formulación de Miguel. La guía ampliada y AGENTS.md recogen que toda incorporación a main requiere PR y que editar no autoriza fusionar. Se conservan los registros históricos de excepciones anteriores.

Verificación: generador ejecutado con Python del runtime incluido; PDF de una página carta y texto dentro de márgenes. PNG revisado visualmente: pie completo legible, sin recortes ni superposiciones, conservando tamaño de letra, logo, flechas y cursivas. SVG/PDF/PNG regenerados fuera del blog. Sin impresión física, commit ni push.


## B078 — URL confirmada y comprobaciones en producción

Fecha de registro: 2026-10-10. Prompt: P-ME-056. Miguel confirma https://seminario-iie.netlify.app/ como dirección de producción. Se registra en README, OPERACION-BLOG y guía interna Git + IA; se explicita el ciclo de comprobación local, PR aprobado, contenido en main, respuesta y contenido remoto, interacción cuando corresponda y evidencia de cierre. La URL ya figuraba en artefactos previos; esta entrada conserva la confirmación directa y su uso operativo.

Verificación observada mediante urllib.request con Python de .venv: HTTP 200 y títulos correspondientes en portada, recursos/zotero.html y exploraciones/plantilla.html; presentes temporal-zotero y tabla-desplazable en sus respectivos HTML. La herramienta web no pudo acceder a la URL; la consulta HTTP directa sí. Es una comprobación de disponibilidad y contenido, no una nueva prueba visual/móvil ni una auditoría completa de enlaces o del despliegue. No se consultó el panel de Netlify ni se acreditó su commit de despliegue. Documentación interna únicamente; sin render, commit, push o publicación.


## B079 — Entrega de la guía Git + IA mediante commit y PR

Fecha de registro: 2026-10-10. Prompt: P-ME-057. Se prepara commit y push de miguel/guia-git-ia y PR dirigido a main con guía interna, ficha v1.2 editable/imprimible, reglas de integración y URL/procedimiento de verificación en producción. Fetch sin nuevos commits en main; no existe PR previo de esta rama. PROMPTS.md histórico local excluido de la selección. No se fusiona.

Verificación de entrega: .venv/Scripts/python.exe scripts/site.py check completa correctamente las 19 páginas, entornos, enlaces locales y límites de publicación. Se observan advertencias regionales conocidas de R y de transporte TCP del kernel Jupyter; ejecución y controles concluyen correctamente. Se excluyen únicamente dos diferencias incidentales del render: ID de celda Python y fecha de modificación del listado de sesiones. No cambian fuentes ni contenido público. Enlaces locales de las guías existentes y SVG bien formado comprobados. PDF v1.2 conserva la revisión visual y geométrica de B077, sin cambios posteriores. scripts/check_repo.py revisó correctamente 163 archivos del índice antes del commit. El espacio final en el prompt P-ME-054 se conserva por fidelidad literal; no afecta a los artefactos.

## B080 — Aportaciones iniciales I005/I006 y exploración E001

Nota de identificación: esta entrada utilizó provisionalmente B073 en la rama de Octavio antes de integrar main; su identificador vigente es B080.

Fecha de registro: 2026-10-11. Prompts: P-OE-001/P-OE-002. Trabajo exclusivo en octavio-desarrollo-curso. Verificados libres I005, I006 y E001 antes de asignarlos. Originales copiados íntegros a docs/aportaciones con nombres conservados y SHA256 coincidente con las fuentes autorizadas; atribución según metadatos: Nohemy Cardona y Daniel Germán Hernández Torres. README de procedencia y huellas, sin crear otro registro de ideas. E001 conserva los 17 y 10 párrafos no vacíos respectivos, cotejados automáticamente contra los DOCX, y distingue transcripción, análisis asistido por IA y decisiones pendientes.

Fichas iniciales valoradas documentalmente, no proyectos aprobados. E001 reúne matriz, correspondencia con las 13 cuestiones sin modificar docs/PREGUNTAS-DISENO-PEDAGOGICO.md, seis actividades candidatas con evidencia esperada, posibles proyectos posteriores y devolución propuesta. Roles didacta y revisor aplicados en esta conversación; no revisión independiente. Índices enlazados y scripts/check_site.py ampliado a 22 páginas. README, PLAN, AGENTS, programa y SVG canónico sin cambios. Registro literal de los encargos en prompts/octavio.md; las instrucciones de los originales no se ejecutaron.

Verificación observada: scripts/site.py check con Python empaquetado 3.12.14 se detuvo porque Rscript no está disponible; también falta .venv local. No se instalaron dependencias ni se configura otro entorno. Quarto 1.8.27 generó únicamente las cinco páginas editoriales afectadas mediante render <archivo> --no-execute; se conserva su salida y recursos generados en blog/_site. No equivale a reconstrucción completa ni reejecución científica R/Python. scripts/check_site.py pasó con 22 páginas esperadas. Comprobación adicional de 205 enlaces y anclas de las cinco páginas, original/copia, transcripción literal y huella del documento protegido correcta.

Playwright con Edge local: navegación índice → fichas → anclas E001 comprobada; cinco páginas revisadas a 1440 y 390 px sin desbordamiento de página en la comprobación final. Se corrigieron tablas de E001 mediante contenedores desplazables accesibles y el formato de un nombre largo. El primer selector auxiliar no contemplaba ./ en href; corregido, la navegación pasa. Exportación de I005/I006: una página carta cada una, caracteres dentro de límites y PNG examinados sin recortes ni superposiciones; se añadió espera de fuentes a la exportación de revisión. No hubo impresión física. Capturas de fichas, índice y secciones de E001 examinadas. Evidencias en .local/qa-aportaciones, fuera de Git.

Control existente scripts/check_repo.py pasó sobre los 157 archivos del índice previo; no se añadieron archivos al índice y ese resultado no acredita un índice de entrega. Se revisan por separado tamaño/política de los archivos nuevos y diferencias. Pendientes: revisión de Octavio/Miguel, devolución a participantes, selección académica y comprobación completa desde el entorno R/Python del proyecto antes de integrar. Sin commit, push, publicación ni contacto con participantes.

## B081 — Direcciones preferentes para lectura

Fecha de registro: 2026-10-12. Prompt: P-ME-058. Registradas las URL de café, iie-teoría e iie-elementals en README y D28 de FUENTES-Y-DECISIONES. Se establece el uso preferente de los renders para lectura y para compartir; los archivos fuente y repositorios autorizados se conservan para análisis detallado y trazabilidad. No se atribuye un repositorio a iie-elementals ni se acredita disponibilidad o equivalencia de versiones sin comprobarlas.

Trabajo documental en miguel/urls-lectura, creada desde main actualizado por avance rápido a a64249c. Sin cambios al blog ni al SVG canónico; sin commit, push o publicación. Verificación: lectura de las adiciones y git diff --check; no se requiere regenerar el blog para estos registros internos.

## B082 — Enlaces del blog conforme al uso preferente

Fecha de registro: 2026-10-12. Prompt: P-ME-059; aplica D28/P-ME-058. Revisión de enlaces y menciones en las fuentes del blog: la referencia de lectura a «Lo Básico de Redes Bayesianas» apuntaba al QMD en GitHub. Ahora dirige al artículo renderizado; se conserva por separado el enlace al commit fuente utilizado para código y trazabilidad. Se añaden enlaces de lectura a iie-teoría en la apertura, la sesión inicial y el índice de exploraciones. La plantilla de participantes conserva GitHub porque se usa para copiar sus archivos. No se encontraron enlaces a iie-elementals que corregir. Guía climática v0.2 con nota editorial, regla de enlaces incorporada a OPERACION-BLOG y estado en PLAN.

Verificación: urllib.request con Python de .venv obtuvo HTTP 200 y títulos correspondientes en las tres portadas proporcionadas y en https://cafe-sustentable-blog.netlify.app/posts/redes-bayesianas-basico/. La herramienta web no pudo abrir la portada de café; la comprobación HTTP directa sí. No se acredita equivalencia del contenido actual con versiones históricas. scripts/site.py check terminó correctamente: entornos consistentes, ejecución R/Python y 22 páginas, enlaces locales y límites de publicación. Advertencias regionales conocidas de R y de transporte TCP del kernel Jupyter. Comprobados los href nuevos en los cuatro HTML. scripts/check_repo.py pasó sobre los 176 archivos del índice existente; se comprobó también la política sobre los archivos modificados del árbol de trabajo, sin preparar un índice de entrega.

Render con Quarto 1.10.18 del entorno local: se conservan las cuatro páginas afectadas y el índice de búsqueda regenerado. Se restauran las páginas no editadas y recursos auxiliares que habían cambiado solo por proceder de Quarto 1.8.27, además del ID incidental de celda Python y la fecha de listado de sesiones. scripts/check_site.py vuelve a pasar tras esa selección. Sin cambios de diseño intencionales ni inspección visual nueva; git diff --check sin errores. SVG canónico intacto. Continúa el trabajo de P-ME-058 en miguel/urls-lectura; sin commit, push, fusión o publicación.

## B083 — Entrega de enlaces de lectura mediante commit y PR

Fecha de registro: 2026-10-12. Prompt: P-ME-060. Se prepara commit y push de miguel/urls-lectura y PR dirigido a main, con el registro de las tres URL y su aplicación al blog. Fetch confirma main sin novedades respecto de a64249c; API GitHub confirma ausencia de PR abierto de esta rama. Se conserva PROMPTS.md histórico local fuera de la entrega. No se fusiona ni se publica en este encargo.

Se mantiene la verificación completa de scripts/site.py check registrada en B082: fuentes y salida editorial no cambiaron desde esas comprobaciones. Comparación semántica de search.json: sin altas ni bajas, solo cuatro registros afectados por el encargo; el resto de la diferencia corresponde al orden del índice regenerado. Revisión de diferencias y control del índice de entrega antes del commit; integración y verificación de producción pendientes.

## B084 — Lectura de contexto y diagnóstico de la copia local

Fecha de registro: 2026-10-13. Prompt: P-ME-061. Consultados README, PLAN, AGENTS, fuentes y decisiones, entornos, operación editorial, calidad, reproducibilidad, colaboración Git, registros y documentación bibliográfica; lectura selectiva de apertura, semillero, exploraciones, diseño pedagógico y presentaciones. Revisión de orientación y continuidad, no auditoría exhaustiva ni validación científica. Sin consulta de proyectos hermanos ni modificación del SVG o del blog.

Git: árbol inicialmente limpio en main, commit 92a6880 (PR #12). Tras git fetch origin, git rev-list --left-right --count main...origin/main devuelve 0/0. Rama local miguel/contexto-copia-equipo creada para estos registros; sin commit, push, fusión ni publicación. PLAN conserva estados históricos de integración pendiente superados por el historial Git; no se reconciliaron en este encargo.

Diagnóstico: .venv/Scripts/python.exe --version falla al intentar iniciar el intérprete referenciado en la instalación Python312 del usuario. pyvenv.cfg declara Python 3.12.3, distinto de la línea base documentada 3.12.14. Rscript --version responde R 4.6.0; quarto --version responde 1.10.18. Existen renv/library y .venv, sin verificar paquetes; faltan tools.local.json, PROMPTS.md histórico y el mapa img/Mapa_México_Página_3.png excluido de Git. git config --get core.hooksPath no devuelve configuración. No se restauraron entornos, instalaron dependencias, ejecutaron pruebas ni reconstruyó el blog. La copia versionada está sincronizada; la reproducción completa en este equipo queda pendiente de preparar y verificar Python/R y recursos locales necesarios.

## B085 — Calendario, Git local y componente de presentaciones (<20 MiB)

Fecha de registro: 2026-10-13. Prompt: P-ME-062. Trabajo en rama `miguel/preparacion-git-presentaciones` a partir de `main` actualizado (92a6880, PR #12).

1. **Página de preparación (`preparar-proyecto.qmd`):** retirado el callout de aviso `#temporal-preparacion` y la nota de versión preliminar. Incorporado el acuerdo formal del calendario: inicio el 14 de octubre de 2026, 16 sesiones semanales de una hora los viernes de 14:00 a 15:00 hrs, con flexibilidad acordada entre participantes.
2. **Control de versiones local con Git:** añadido paso 2 e instrucciones en `preparar-proyecto.qmd` para inicializar Git en el espacio de trabajo local (`git init`, `git add .`, `git commit`), explicitando que no se requiere respaldo en GitHub ni en servicios en la nube en esta etapa. Actualizada la directiva correspondiente en `plantilla-participantes/README.md` y `plantilla-participantes/PROYECTO.md`.
3. **Presentaciones en el blog (<20 MiB):** se autoriza la excepción para presentaciones consolidadas en formato `.pptx` de hasta 20 MiB en `blog/presentaciones/`, manteniendo excluidos borradores y versiones intermedias fuera del blog. Actualizados `.gitignore`, `scripts/check_repo.py`, `scripts/check_site.py` y `blog/_quarto.yml`. Creada la página `blog/presentaciones/index.qmd` y copiada `output/Introduccion-iie3t-redes-bayesianas-v5.pptx` (17.2 MB) para descarga pública. Actualizadas directivas en `AGENTS.md`, `docs/COLABORACION-GIT-IA.md` y `presentaciones/README.md`.

## B086 — Criterios de llenado, ejemplo de ficha y consolidación de la sesión 01

Fecha de registro: 2026-10-13. Prompts: P-ME-063–P-ME-067.

Se clarifica el enfoque didáctico de la sesión 01 («Observar, contextualizar e inferir») y la lógica de los 5 pasos prácticos de la sección `## Práctica`. A solicitud de Miguel, se integra en `blog/posts/01-tres-capas/index.qmd`, bajo la sección de materiales, un bloque colapsable (`::: {.callout-note collapse="true"}`) con los criterios para llenar cada una de las 7 columnas de la [Ficha de observación](blog/recursos/guia-observacion.csv) y una tabla de ejemplo ilustrativo de bosque templado alojada dentro del contenedor accesible `.tabla-desplazable` con soporte para foco por teclado y ayuda visual en dispositivos móviles.

Con base en la resolución del contenido (P-ME-067), se retira el callout de aviso temporal `#temporal-sesion-01` («Por acordar») y se actualiza la sección de procedencia para atribuir la propuesta didáctica al esquema y desarrollo conceptual del equipo, omitiendo el enlace al manuscrito en desarrollo por no estar listo para difusión pública.

Verificación: Quarto 1.10.18 generó `_site/posts/01-tres-capas/index.html` sin incidencias; `python scripts/check_site.py` reportó las 23 páginas esperadas, enlaces locales íntegros y límites de publicación respetados; `python scripts/check_repo.py` completó el control de políticas sobre 176 archivos sin hallazgos.

## B087 — Entrega de preparación, presentaciones y consolidación de sesión 01

Fecha de registro: 2026-10-13. Prompt: P-ME-068.

Se reúnen los hitos B085 y B086 para entrega hacia `main` mediante la rama `miguel/preparacion-git-presentaciones`. Incluye: 1) formalización de fechas y horarios de inicio del seminario, inicialización de Git local en la preparación y plantillas de participantes; 2) componente de presentaciones con descarga pública de la presentación v5 (<20 MiB) y ajuste de políticas de repositorio; 3) consolidación didáctica de la sesión 01 (desplegable de guía de observación y ejemplo accesible, retiro de marca temporal y atribución conceptual sin enlace público); 4) reconstrucción completa del blog (23 páginas en `blog/_site/`).

Se comprueba el índice de entrega antes del commit con `scripts/check_repo.py` y `scripts/check_site.py`. Commit funcional `7cd67fe` publicado en `miguel/preparacion-git-presentaciones`. Se crea el PR #13: https://github.com/equihuam/Seminario-IIE-3T/pull/13 dirigido a `main` para habilitar el *deploy preview* de Netlify y la revisión docente. No se realiza la fusión directa a `main`.





## B088 — Acuerdo de calendario en la portada y contexto del PR #13

Fecha de registro: 2026-10-13. Prompt: P-ME-069. Revisados README, PLAN, ENVIRONMENT, operación del blog, colaboración Git, fuentes y decisiones (D28), registros recientes y diferencia local respecto de origin/main. La rama actual `miguel/preparacion-git-presentaciones`, commit ee99548, contiene la entrega del PR #13 documentada en B087; un único worktree. No se logró verificar el estado remoto: fetch no pudo escribir FETCH_HEAD en el sandbox; la consulta HTTPS a la API falló y la apertura web del PR no recuperó contenido. El PR se adjuntó a esta conversación. Esta revisión es de contexto y alcance local, no una revisión independiente ni una auditoría completa del PR.

Retirado el bloque temporal de portada y añadido literalmente el calendario acordado por Miguel. Conservadas ambas indicaciones: inicio el 14 de octubre y reuniones los viernes. Quarto 1.10.18 regeneró únicamente la portada y el índice de búsqueda; requirió acceso a su caché local mediante ejecución aprobada. `python scripts/check_site.py`: 23 páginas esperadas, enlaces y límites correctos. Texto comprobado en fuente y HTML; ausencia de temporal-apertura comprobada. `git diff --check`: sin errores. `python scripts/check_repo.py`: índice existente de 179 archivos correcto; no verifica los nuevos cambios sin seleccionar. No se realizó inspección visual en navegador. `.venv/Scripts/python.exe scripts/site.py check` no pudo iniciar el intérprete de Python312, por lo que la comprobación completa del entorno y reejecución del sitio queda pendiente. SVG original y DOCX sin seguimiento conservados. Sin commit, push, fusión ni publicación; cambios locales preparados para la entrega en evaluación.

## B089 — Entrega del calendario de portada al PR #13

Fecha de registro: 2026-10-13. Prompt: P-ME-070. Autorizados commit y actualización del PR existente. Fetch completado y API GitHub consultada: PR #13 abierto, rama fuente miguel/preparacion-git-presentaciones y base main; sin commits remotos nuevos en la rama fuente. Se prepara la entrega del acuerdo literal y salida regenerada de B088, con sus registros. Se conserva la limitación del check completo por el intérprete no disponible en .venv. Verificación editorial e índice de entrega requeridos antes del commit. No se autoriza ni realiza fusión.

## B090 — Reparación local de la descarga PPTX

Fecha de registro: 2026-10-13. Prompt: P-ME-071. PR #13 confirmado abierto por API GitHub; fetch completado. Solicitudes HEAD al archivo en producción y deploy-preview-13 devuelven HTTP 404. Diagnóstico local: Git conserva el PPTX fuente, pero .gitignore excluye su copia en blog/_site/presentaciones; check_repo también rechazaba esa copia en el índice. Corregidas ambas reglas para la carpeta autorizada conservando el máximo de 20 MiB. Añadido atributo download al botón y una indicación de apertura en aplicación compatible. Cinco pruebas de política pasan, incluida regresión de la copia publicable y límite de tamaño. SHA256 de fuente y salida idénticos: 0611DA2377F2D3E21DBCFFC031D7B38DE6018C65CB7490F8FEE3CACFCC209303.

Comprobación completa .venv/Scripts/python.exe scripts/site.py check ejecutada fuera del sandbox: renv consistente, pip sin dependencias rotas, R/Python reejecutados y 23 páginas verificadas. El fallo anterior al iniciar Python corresponde al aislamiento de ejecución; no acredita un entorno dañado. R emitió advertencias de configuración regional sin interrumpir el proceso. Retiradas diferencias incidentales de las páginas de comprobación y bibliotecas no editadas; check_site vuelve a pasar. Botón download comprobado en HTML. Sin prueba de descarga en navegador ni publicación de esta corrección; pendiente incorporar al PR la copia del PPTX. No se añadió iframe ni PDF. SVG canónico intacto.

## B091 — Entrega de la copia publicable del PPTX al PR #13

Fecha de registro: 2026-10-13. Prompt: P-ME-072. Autorizados nuevo commit y actualización del PR #13. Fetch y API confirman PR abierto hacia main, rama fuente miguel/preparacion-git-presentaciones sin nuevos commits remotos. Entrega de la corrección de B090: copia PPTX en la salida pública, excepciones limitadas de Git y control del índice, botón download, búsqueda regenerada y prueba de regresión. Se conserva la comprobación completa del blog y las cinco pruebas observadas en B090; revisión del índice seleccionado antes de commit. Sin fusión; la descarga remota se comprueba después del push y depende de la actualización de la vista previa de Netlify.


## B092 — Atención de revisión del blog de Octavio v1

Fecha de registro: 2026-10-14. Prompt: P-ME-073. Reporte original conservado fuera del blog; diagnóstico y disposición de cada hallazgo en docs/REVISION-BLOG-OCTAVIO-V1.md. Contraste con main 85cc267 actualizado mediante fetch. Para no mezclar cambios previos de presentación y registros en miguel/mapa-iie-pixeles, se crea miguel/revision-blog-octavio con worktree dentro del proyecto (.worktrees/revision-blog-octavio); exclusión local del contenedor en .git/info/exclude. Sin modificación de los cambios previos ni del SVG canónico.

Aplicados: tabla enteramente hipotética y corrección densidad/tasa en sesión 01 v0.2; entrada breve y separación de preparación documental/técnica; cinco hitos orientativos en Inicio; síntesis y navegación por niveles en E001 v0.3, preservando citas originales y anclas preexistentes. Roles didacta y revisor en esta conversación, sin revisión independiente. El calendario contradictorio reproduce un acuerdo explícito: no se inventa una apertura extraordinaria. T004–T008 registran calendario, carga, objetivos IA, devolución a participantes e integración/publicación.

Verificación: Python 3.12.14 de .venv, R 4.6.0 y Quarto configurado por el proyecto; bibliotecas locales reutilizadas mediante junctions del worktree, sin instalaciones. `.venv/Scripts/python.exe scripts/site.py check`: renv consistente, pip correcto, ejecución R/Python y 23 páginas verificadas. R emite avisos de locale C.UTF-8, sin fallo; se descartan cambios incidentales de las tres páginas de recursos no editadas y se restauran bibliotecas de salida ajenas a la corrección. E001 se vuelve a renderizar después de conservar sus anclas históricas; posterior `scripts/check_site.py` requerido para la salida final.

Comprobaciones puntuales Python: texto citado de E001 idéntico a HEAD, reporte copiado byte por byte, SVG canónico idéntico, seis filas propuestas, enlaces internos de E001 válidos y todos sus IDs previos conservados. Navegador local: Inicio, Preparación y E001 sin desbordamiento de página a 390 y 1280 px; sesión 01 a 390 px abre el desplegable y limita el ancho de tabla a una región desplazable (303 px, contenido 975 px). Capturas inspeccionadas de Inicio, Preparación, E001 y desplegable; no auditoría visual exhaustiva, impresión ni prueba con participantes. No se probaron descargas externas ni producción. Índice de esta entrega seleccionado para check_repo; sin commit, push, PR, fusión ni publicación.

Cierre de comprobaciones B092: `scripts/check_site.py` vuelve a pasar con 23 páginas y `scripts/check_repo.py` revisa 182 archivos del índice sin incidencias de tamaño ni patrones conocidos. `git diff --cached --check` solo señala un espacio final ya presente en la última línea truncada del reporte recibido; se conserva para mantenerlo literal. El mismo control excluyendo ese original pasa sin incidencias. Las copias web del SVG no presentan diferencias de contenido tras normalizar finales de línea en Git.


## B093 — Sincronización y calendario de apertura confirmado

Fecha de registro: 2026-10-14. Prompt: P-ME-074. `git pull --ff-only origin main` ejecutado en miguel/revision-blog-octavio: ya actualizado, HEAD/origin/main 85cc267. La revisión B092 ya utilizaba ese commit. `git fetch origin main:main` avanza main local desde 92a6880 a 85cc267; conserva intacta la rama y cambios de presentación de la carpeta principal. No se integra trabajo editorial en main.

Miguel confirma apertura excepcional el miércoles 14 de octubre de 2026 a las 9:00 h y rutina posterior los viernes de 14:00 a 15:00 h. Actualizados Inicio, Preparar tu proyecto, AGENTS, informe y T004 (resuelto localmente; publicación en T008). Se mantienen 16 sesiones y flexibilidad. El prompt conserva «mañana» literalmente; las páginas usan la fecha explícita, sin atribuir celebración de la sesión.

Nueva ejecución de `.venv/Scripts/python.exe scripts/site.py check`: renv consistente, pip sin dependencias rotas, código R/Python reejecutado y 23 páginas verificadas. Mismo entorno local de B092; avisos de locale de R no detienen la ejecución. Tras descartar diferencias incidentales de recursos no editados y bibliotecas de salida, `scripts/check_site.py` comprueba la salida final. Comprobación de HTML: fecha, 9:00 h, viernes 14:00–15:00 h y 16 sesiones presentes en ambas páginas. Se vuelven a contrastar las seis filas propuestas y las citas originales de E001. No se repite la revisión visual de B092 para este cambio textual ni se comprueba producción. Sin commit, push, fusión o publicación.


## B094 — Entrega de revisión del blog mediante commit y PR

Fecha de registro: 2026-10-14. Prompt: P-ME-075. Autorizados commit, push y apertura de PR hacia main desde miguel/revision-blog-octavio. Fetch confirma base 85cc267 sin nuevos commits; API de GitHub confirma que no hay un PR abierto de esta rama. Se entrega la revisión documentada en B092/B093: calendario excepcional confirmado, ejemplo hipotético corregido, preparación accesible, progresión y niveles de lectura, informe original y TODOs T004–T008.

Se conserva la comprobación completa ejecutada en B093 (23 páginas, R/Python, renv y pip correctos) y la revisión visual acotada de B092. El sitio no cambió desde esa verificación. Antes del commit se seleccionan los registros de esta autorización y se comprueba el índice con scripts/check_repo.py. El espacio final en la última línea del reporte original se conserva para mantener su literalidad; diff --check excluyendo ese original no presenta incidencias. No se autoriza fusión; el PR y el commit remoto permitirán revisar la entrega. El trabajo local de presentación en la carpeta principal permanece separado.

## B095 — Consulta sobre captura local y colectiva del Semillero

Fecha de registro: 2026-11-12. Prompt: P-ME-076. Consultados README, PLAN, entrada y plantilla del Semillero y referencias al registro en plantilla-participantes y docs/aportaciones. El sitio declara que no recibe formularios; la plantilla pública incluye idea, motivación, dos miradas y siguiente paso. No se identificó un formato específico de inquietudes en las rutas examinadas. Se propone un registro original local exportable, recepción privada con acuse, revisión y publicación seleccionada; PWA como acceso común a captura, tareas y calendario. Documentación oficial de Google Forms/Sheets y Netlify Forms consultada para contrastar alternativas. Propuesta conversada, sin implementación ni acuerdos docentes presumidos.

Registro en rama miguel/propuesta-captura-semillero desde main local 4db5bcf; inspeccionados estado y worktrees. Archivos ajenos sin seguimiento preservados. Sin actualización remota, commit, publicación ni pruebas de software; solo cambian los registros de esta consulta.

## B096 — Evaluación preliminar de Supabase para el Semillero

Fecha de registro: 2026-11-12. Prompts: P-ME-077 y P-ME-078. Se propone Supabase como candidato para recepción y almacenamiento central: Postgres, originales en Storage privado y exportación JSON/Markdown al repositorio personal. Consultada documentación oficial de arquitectura, RLS, claves API, pausas y respaldos (https://supabase.com/docs/guides/database/overview, https://supabase.com/docs/guides/database/postgres/row-level-security, https://supabase.com/docs/guides/getting-started/api-keys, https://supabase.com/docs/guides/platform/free-project-pausing, https://supabase.com/docs/guides/platform/backups). Consideraciones: permisos por participante/coordinación, recepción idempotente, conservación de versiones y respaldo separado de archivos. El plan gratuito puede pausarse por baja actividad en siete días; los respaldos de base no incluyen objetos de Storage. Recomendación preliminar; sin creación de servicios, implementación, pruebas, commit ni publicación. Se añade retrospectivamente P-ME-077, omitido en el turno anterior.

## B097 — Implementación local del Semillero v0

Registro: 2026-11-12. Prompts: P-ME-079 y P-ME-080, con antecedentes P-ME-076–078. Fetch confirma origin/main 4db5bcf; rama miguel/semillero-v0 creada desde esa base, preservando los registros de la consulta y los archivos ajenos sin seguimiento. Worktree activo de objetivos de aprendizaje inspeccionado, sin modificarlo. No se modifica el SVG canónico, Rproj, renv ni preferencias del IDE.

Implementados: PWA buildless bajo blog/app, formulario y registro local JSON/Markdown, borrador explícito, importación, OTP para cuentas habilitadas, envío con documento opcional privado, acuse, consulta de versiones y avisos de agenda/tareas. Migración transaccional Supabase con permisos por propietario, recepción idempotente y bloqueo de sobrescrituras, versiones consecutivas, revisiones separadas e historial de avisos. Configurador copia solo URL y clave publicable; .secrets se excluye de Git y del índice permitido. Operación en docs/SEMILLERO-V0.md; plantilla personal INQUIETUD.md y anuncio del piloto en Semillero. Nombre seminario-iie comunicado por Miguel; todavía no existe .secrets/supabase.json al verificar, sin conexión ni escrituras remotas.

Verificaciones observadas: Node 20.10.0, npm y PGlite 0.3.14 bloqueado; npm test en tests/semillero: 8 pruebas correctas, incluida ejecución SQL en PostgreSQL/WASM con roles y auth/storage simulados. Casos: acceso cruzado denegado, anónimo sin recepción, original inmutable por cliente, reintento mismo acuse, conflicto por contenido, corrección consecutiva, adjunto pendiente, historial de avisos y visibilidad pública seleccionada. Pruebas de API con transporte simulado: caída de red no produce acuse, carga repetida verifica huella y OTP no crea cuentas. Estos casos no comprueban Auth ni Storage del proyecto real.

Python 3.12.3 de .venv: unittest discover: 13 pruebas correctas, incluidas proyección pública sin contraseña y rechazo de configuración administrativa. scripts/site.py check ejecutado con R 4.6.0 y Quarto configurado por el proyecto: renv consistente, pip sin dependencias rotas, R/Python reejecutados y 24 páginas esperadas verificadas (23 Quarto y app). Avisos de locale de R; cambios incidentales en recursos y listado de sesiones, y eliminaciones de bibliotecas ajenas restaurados desde HEAD; check_site posterior correcto. No se atribuye la versión Python documentada históricamente a esta ejecución.

Navegador: preparación y guardado de aportación sintética, recuperación tras recarga, envío deshabilitado en modo local; revisión visual móvil a 390 px sin desbordamiento horizontal y escritorio a 820 px. Salida generada /app/ servida en 127.0.0.1:8766, captura en output/semillero-v0/vista.png. No se probaron instalación PWA, trabajo offline ni envío real de correo/documento. Íconos nativos SVG/PNG, generador opcional con Pillow 12.3.0 ya disponible, dependencia específica documentada; sin instalaciones ni cambios a bloqueos editoriales. Npm se instaló con confianza de CA públicas del almacén Windows exportadas a .local, sin desactivar TLS ni modificar configuración global.

Pendientes T009: datos de conexión, inspección y aplicación remota de migración, dos cuentas habilitadas, correo SMTP, verificación de recepción/archivo y permisos en Supabase real, respaldo y prueba con participantes. Sin commit, push, PR, fusión ni publicación. Revisión didáctica/conceptual propia documentada en D29, sin atribuir revisión independiente.

Cierre local B097: índice seleccionado con 215 archivos revisado por scripts/check_repo.py sin incidencias; git diff --cached --check correcto. Nueva ejecución final de unittest discover: 13 pruebas correctas, incluida protección de .secrets también dentro de salida pública. Fuentes de blog/app y salida generada cotejadas byte por byte; SVG canónico sin cambios. .secrets/supabase.json continúa ausente. La vista previa local queda disponible en http://127.0.0.1:8766/app/ para revisión; no es publicación remota.

## B098 — Conexión real de Supabase y adaptación móvil

Registro: 2026-11-12. Prompts: P-ME-081–085. Archivo privado localizado por indicación de Miguel bajo su carpeta .secrets/supabase, fuera del repositorio y leído únicamente para este encargo. No se modifica ese archivo externo ni se copia su contraseña. SupabaseUrl y clave publicable comprobadas contra Auth settings (HTTP 200). ProjectRef del archivo conserva un marcador; el proyecto real owqoinfndqzqwiiiexks se coteja en el panel con nombre seminario-iie y región us-east-1. Host y usuario del pooler de sesión confirmados visualmente en Connect: aws-1-us-east-1.pooler.supabase.com:5432, postgres.owqoinfndqzqwiiiexks. Certificado público descargado desde el enlace de Database Settings a .local; conexión pg 8.16.3 con TLS verificado, sin desactivar validación de certificado ni nombre. No se exponen contraseñas ni claves administrativas.

Inspección SQL inicial: PostgreSQL 17.11, public sin tablas, Storage sin políticas ni bucket originales. Migración 202611120001 aplicada mediante supabase/admin.mjs; lectura posterior de cinco tablas con RLS habilitado. Prueba supabase/verify.mjs sobre la base real: dos identidades sintéticas y registros dentro de una transacción; recepción, mismo acuse al reintentar, conflicto de sobrescritura, corrección consecutiva, aislamiento de propietario y rechazo anónimo correctos. ROLLBACK y lectura posterior comprueban ausencia de esas semillas y usuarios. API REST real: avisos públicos HTTP 200, versiones privadas sin sesión HTTP 401. La prueba SQL no ejecuta entrega de correo ni carga real de bytes por Storage API.

El panel Auth confirma que no hay cuentas habilitadas y que editar la plantilla OTP exige SMTP propio. Se solicita a Miguel proveedor o aplazamiento para la laptop; no se envían mensajes ni se crean cuentas ni credenciales. La PWA refleja base conectada y acceso por correo en preparación; --email-ready solo se usará después de configurar y comprobar SMTP/OTP/cuentas.

Rediseño pedido en P-ME-083: nueve tarjetas para identidad, pregunta, motivación, contexto, documento, condiciones, copia, acceso y envío; siguiente/anterior, reconocimiento de gesto horizontal, foco y teclado, movimiento reducido, agenda y acuses en vistas separadas. La separación de contexto y documento evita sobrecarga en pantalla pequeña. El estado del borrador se conserva entre tarjetas. En navegador: 320x568, 360x640 y 390x844, nueve tarjetas recorridas en cada tamaño; tras ajustes compactos, sin scroll de página ni desbordamiento horizontal, con controles fuera del contenido. Se preserva desplazamiento interno para texto largo, zoom o teclado que reduzca el área útil. No prueba física de gestos ni teclado virtual. Se corrigió la invocación de fetch por contexto del receptor, detectada al consultar agenda desde navegador; agenda real vacía visible tras la corrección, sin fechas inventadas.

P-ME-085 autoriza commit y push para continuar en laptop. git pull --ff-only origin main ejecutado en miguel/semillero-v0: ya actualizado (4db5bcf), sin fusión a main. Dependencia administrativa pg 8.16.3 y su lock se aíslan en supabase/. Guía de continuación, comprobaciones finales y entrega remota en preparación; no se presume publicación de Netlify.

Cierre de B098: npm test final descubre y aprueba 10 pruebas, incluida clasificación de gestos y regresión del contexto de fetch. unittest discover aprueba 13 pruebas; node --check correcto para app, navegación y herramientas administrativas. scripts/site.py check vuelve a ejecutar R/Python, comprueba renv/pip y verifica 24 páginas esperadas. Se restauran únicamente diferencias incidentales de recursos/listado/bibliotecas de salida generadas por esta ejecución; check_site posterior correcto. Nueve tarjetas recorridas a 320x568 tras la adaptación compacta: scroll de página y tarjeta cero para el contenido de prueba; validación impide avanzar sin autoría. Agenda vacía consultada correctamente desde navegador contra Supabase real. No se afirma prueba física de teléfono, gesto táctil real, teclado virtual, instalación PWA ni entrega de correo.

Salida blog/_site/app cotejada byte por byte con fuentes. Configuración pública contiene exclusivamente URL, clave publicable e indicador emailAccessReady=false; contraseña y certificado fuera del contenido publicable. Capturas locales en output/semillero-v0/vista-movil.png y vista-compacta.png, sin incorporarlas al índice. La vista previa 127.0.0.1:8766/app/ sirve la salida consolidada. Se prepara commit/push autorizado, con main sin modificar; la integración y publicación continúan pendientes de PR aprobado.

## B099 — Entrega del Semillero v0 para continuar en laptop

Registro: 2026-11-12. Prompt: P-ME-085. Commit de implementación 95d6058 publicado en origin/miguel/semillero-v0; SHA remoto cotejado mediante git ls-remote. git pull --ff-only origin main había confirmado base actualizada 4db5bcf, y un fetch posterior no muestra commits pendientes de esa base. PR #15 abierto como borrador hacia main y localizado por consulta posterior: https://github.com/equihuam/Seminario-IIE-3T/pull/15. Sin fusión ni publicación de Netlify.

Evidencia de la entrega en B097/B098: 10 pruebas Node/PGlite, 13 Python, comprobación completa del blog (24 páginas), prueba SQL remota con ROLLBACK, API 200/401 y tarjetas móviles en tres tamaños. Índice de 224 archivos sin incidencias; diff --check correcto y contraseña ausente del diff seleccionado. Solo configuración pública viaja con Git. SMTP, plantilla OTP y cuentas permanecen pendientes; el piloto lo indica y deshabilita el acceso por correo. Guía para clonar/actualizar, previsualizar y administrar sin repetir migración: docs/SEMILLERO-V0.md. Archivos ajenos sin seguimiento y worktree de objetivos de aprendizaje conservados.

## B100 — Agenda inicial y citas personales

Registro: 2026-11-12. Prompt P-ME-086. La Agenda abre la PWA, con Mi semilla a la derecha. Los avisos admiten temas y actividad en el texto existente. El formulario permite ajustar los datos de una cita y preparar un enlace de Google Calendar u Outlook web personal. Comprobados la apertura y los campos en el navegador, 11 pruebas Node/PGlite y 24 páginas con scripts/site.py check. Prueba de enlaces con datos sintéticos; guardado en una cuenta personal pendiente de prueba de usuario.

## B101 — Ficha pactada desde el repositorio y directiva individual

Registro: 2026-11-12. Prompt P-ME-087. La ficha de coordinación para el 18 de noviembre alimenta Agenda y el formulario personal desde encuentros.json. Se comprobó en el navegador el inicio 14:00, duración 60, tema y bloques 45/10/5, con enlace al PPTX introductorio v5. Pruebas Node/PGlite: 12 aprobadas. scripts/site.py check: 24 páginas verificadas. El parche se aplicó en un repositorio temporal y conservó su directiva anterior. No se aplicó a repositorios de participantes. Pendientes de distribución y prueba en cuentas personales.

## B102 — Carpeta autónoma para prueba manual en Netlify

Registro: 2026-11-12. Prompt P-ME-088. Generado el piloto desde la salida pública con scripts/prepare_netlify_pilot.py y entregado en apps/_pwa-control-clase de la carpeta principal. Entrada en la raíz, PWA en /app/, presentación local y enlaces al blog público. Verificados recursos por HTTP sirviendo exclusivamente el directorio de entrega, incluidas la ficha, la presentación y el parche. La prueba de despliegue en Netlify queda a cargo de Miguel.

## B103 — Agenda compacta y corrección del paquete por arrastre

Registro: 2026-11-12. Prompt P-ME-089. El paquete anterior incluía un PPTX de 18 074 607 bytes. La guía de Netlify identifica archivos individuales mayores de 10 MB como causa probable de bloqueos de la subida manual. Sin registro del intento cancelado, la causa exacta queda sin confirmar. El generador verifica por SHA-256 el PPTX en el blog y lo enlaza. Paquete regenerado: 20 archivos, 80 502 bytes, máximo 21 511 bytes; todos comprobados por HTTP. Programa y materiales e instrucciones del parche quedan plegados en Agenda. Apertura de las instrucciones y cierre con teclado verificados en navegador. 12 pruebas Node/PGlite correctas y 24 páginas verificadas con site.py check. Pendiente la prueba de despliegue del usuario.

## B104 — Google Drive para materiales grandes

Registro: 2026-11-12. Prompt P-ME-090. ENVIRONMENT.md ya contemplaba un almacén externo. Drive figuraba como posibilidad para recibir semillas en P-ME-076, sin acuerdo previo localizado para archivos grandes. Creada carpeta de coordinación y subido el PPTX v5. Comprobados mediante consulta posterior carpeta de destino, tipo, tamaño y estado privado del archivo. Destino y uso por los alumnos en docs/SEMILLERO-V0.md.

## B105 — Tablero de Trabajo, instalación y actualización de proyectos

Registro: 2026-11-12. Prompt P-ME-091. Miguel confirma el despliegue rápido del paquete anterior. Cambiados encabezado, título y nombre de instalación a Tablero de Trabajo. Las instrucciones orientan la actualización del proyecto existente con el parche. Botón Instalar con diálogo nativo cuando se ofrece y guía manual alternativa. Se conserva el identificador /app/. Se regeneró y cotejó el paquete de despliegue. Pasaron 12 pruebas del proyecto y la comprobación del sitio de 24 páginas. Ayuda, cierre y eventos de instalación comprobados con eventos simulados, pendiente instalación física en teléfono.

## B106 — Ayuda de instalación según la prueba de Miguel

P-ME-092, registrado el 2026-11-12. En el Android de Miguel, Chrome permitió instalar el tablero y crear un acceso directo. En Edge se observó el acceso directo con insignia. La ayuda explica cómo distinguir ambos resultados y verificar la instalación en Ajustes. Texto cotejado en la fuente, el blog generado y la carpeta manual de Netlify.

## B107 — Títulos y encabezados sin punto final

P-ME-093. Se incorporó la regla editorial en AGENTS.md y se retiró el punto final de siete títulos y un encabezado de recuadro del Tablero de Trabajo. Cambios cotejados en fuente, salida del blog y carpeta del piloto.

## B108 — Fundamento ortográfico de la pauta editorial

P-ME-094 precisa B107. AGENTS.md y los criterios de calidad recogen la condición de encabezado independiente. La Ortografía, § 3.4.1.2.1, extiende la regla a títulos que ocupen varios renglones. Las dos referencias quedan enlazadas en los criterios de calidad.

## B109 — Personalización del registro en la agenda

P-ME-095. El desplegable del formulario dice «Personaliza el registro en tu agenda». Etiqueta verificada en la fuente, la salida del blog y la carpeta del piloto.

## B110 — Ayuda para Edge estable en Android

P-ME-096. Se identifica en la ayuda el acceso directo con insignia observado por Miguel en Android con Edge. Canary figura como aplicación aparte en Google Play. La aparición de una opción de instalación en una versión experimental no acredita por sí sola la generación de un WebAPK en el dispositivo del participante.

## B111 — Prueba en iPhone pendiente

P-ME-097. Miguel indica que Octavio hará la prueba en su iPhone. Responsable y observaciones previstas registrados en PLAN.md.

## B112 — Instalación del tablero en Android con Chrome

P-ME-098. Miguel confirmó la instalación con Chrome en su Android. En ese dispositivo, Edge estable y Canary no produjeron la instalación en la lista de aplicaciones. La ayuda del tablero indica abrir la URL en Google Chrome, elegir Instalar y verificar en Ajustes → Aplicaciones. Se cotejó el texto en la fuente, la salida del blog y el paquete para Netlify.

## B113 — Alternativas para abrir la cita en Outlook

P-ME-099. El botón muestra enlaces de navegación para cuentas personales e institucionales y permite descargar un archivo iCalendar con las notas y el horario. La petición de diagnóstico al enlace personal agotó el tiempo de espera. Sin evidencia de un bloqueo de seguridad. Pruebas locales de generación de enlaces y contenido del archivo; guardado en cuenta Microsoft pendiente.

## B114 — Descarga directa de la cita para Outlook

P-ME-100. Miguel confirmó que el archivo .ics funciona y que los dos enlaces web fallan en su prueba. La ficha ofrece la descarga directa en el formulario y Google Calendar. Verificados hora inicial, final y notas editadas en la prueba local y 24 páginas con check_site.py. Paquete local actualizado.

## B115 — Ícono del tablero visible en iPhone

P-ME-101. La captura compartida muestra el ícono verde con el brote en la pantalla de Inicio. Se registró esta observación en PLAN.md. La apertura desde el ícono queda pendiente de comprobación.

## B116 — Apertura desde Inicio en el iPhone de Octavio

P-ME-102. Miguel transmite la observación de Octavio de que el tablero abierto desde el ícono no se ve como pestaña. Se actualizó el estado de la prueba en PLAN.md.

## B117 — Primer respaldo relacional del Semillero y ensayo de recuperación

2026-11-12 · P-ME-103. En miguel/semillero-v0, backup.mjs leyó las cinco tablas del proyecto seminario-iie en una instantánea consistente por TLS. Archivo privado semillero.json, captura UTC 2026-11-13T04:41:09.766Z, SHA256 EE672BA1E57A7652F731177585C4B199B95CCA2677BEF52DD3E214F896EBB77F. verify-backup.mjs regeneró las cinco tablas en PGlite y cotejó cero filas en cada una. git check-ignore confirmó la exclusión de la copia. Con Node y las dependencias fijadas, node --test sobre database.test.mjs, model.test.mjs y calendar.test.mjs pasó 12/12, incluido el ensayo con filas sintéticas en todas las tablas. verify.mjs comprobó en remoto recepción idempotente, corrección, aislamiento, reversión de datos sintéticos y API de avisos/privada (HTTP 200/401). El respaldo cubre datos relacionales; las cuentas, archivos de Storage y entrega de OTP quedan pendientes.

## B118 — Agenda del seminario por suscripción

P-ME-104. Retirado el formulario de personalización. Feed estático con identificador estable por encuentro, revisiones y cancelaciones. Primera sesión del 18 de noviembre a las 14:00–15:00, Ciudad de México. El paquete de Netlify entregó el archivo por HTTP local con estado 200 y tipo text/calendar. Pasaron 12 pruebas Node/PGlite, incluido el cotejo del calendario y la reprogramación y cancelación simuladas. check_site.py comprobó 24 páginas. Verificación en cuentas y publicación pendientes.

## B118 — Precondiciones del recorrido T009 con participantes

P-ME-105, 2026-11-12. La consulta directa al proyecto confirmó cero filas en auth.users y originales con public=false. En Authentication → Emails el panel indica que usa las plantillas predeterminadas y exige configurar SMTP propio para editarlas. La aplicación solicita códigos solo para cuentas existentes. Se identificaron en privado los dos destinatarios. Quedan pendientes la configuración del remitente y de la plantilla con código, el alta de las dos cuentas, los accesos y la prueba HTTP con un archivo sintético.

## B119 — Correo de acceso del piloto

P-ME-105 y P-ME-106. El panel permitió guardar la plantilla «Código de acceso al Semillero IIE-3T» con la variable de código. Supabase informó que envió las dos invitaciones. Una lectura posterior de Auth confirmó ambas cuentas. Al hacer esa lectura aún no constaban inicios de sesión ni acuse de la semilla T009. El aviso del proveedor se refiere a la entregabilidad. La recepción en cada buzón y la prueba con el objeto requieren evidencia de cada participante.

Seguimiento de B119: Auth aceptó la solicitud de código para Miguel (HTTP 200). Gmail devolvió una coincidencia con el asunto exacto del OTP en el buzón destinatario. Se verificó solo la presencia del mensaje. Se abrió PowerShell para que el titular lo introduzca directamente.

Seguimiento T009 (B119). El acuse local de la versión 1 y la marca sha256_verified confirman que Miguel entró por OTP, envió la semilla sintética y recuperó de Storage los bytes originales. Se preparó un ZIP local para el contraste desde la sesión de Octavio con la misma ruta de objeto. Pendiente su resultado HTTP.

Corrección a B119. Miguel informó que la primera invitación a Octavio usó una dirección incorrecta. Se cursó la invitación a la dirección corregida con punto y se verificó su registro en Supabase Auth. Se actualizó el ZIP privado y se cotejó la dirección dentro del archivo comprimido. Queda pendiente la prueba desde la cuenta correcta.

Seguimiento de T009. Para Octavio se preparó un ZIP con un HTML autónomo que solicita el OTP y comprueba el mismo adjunto desde el navegador. Se verificaron la sintaxis de JavaScript y el contenido del ZIP. La prueba con su correo y navegador queda pendiente.

Seguimiento de T009 (P-ME-108). El piloto para arrastre conservaba desactivado el acceso por correo después del acceso OTP de Miguel. Habilitado en la configuración local y el paquete; el formulario explica el requisito de sesión antes del envío e inicializa los controles antes de esperar la agenda. Pendientes el redespliegue por Miguel, la prueba del formulario publicado y el contraste de Octavio.

P-ME-109. Comprobado que el tablero presenta fichas comunes y que la descarga ICS es voluntaria, sin destinatarios. Aclarado en la agenda y el paquete de entrega. La URL de suscripción del piloto en Netlify devolvió página no encontrada antes del redespliegue.

P-ME-110. El estado de conexión parecía una invitación a pulsarlo y la consulta exigía atravesar el formulario de una nueva semilla. Añadidos accesos directos al inicio de sesión desde el estado y desde Mis envíos; desde esta última vista se vuelve al listado al validar el código. Actualizado el paquete local de despliegue.

P-ME-111. Semillas publicadas y Actualizar mi proyecto quedaron debajo de las pestañas del tablero, con áreas táctiles de al menos 44 px. El enlace público lleva a Registro de ideas. Actualizados fuente, salida y paquete del piloto.

P-ME-112. El tablero móvil deja crecer la página con el contenido y reserva espacio al pie para el área segura. En Edge con emulación móvil (390×844, 320×568 y 844×390), la tarjeta de acceso cupo completa y Guardar borrador quedó al alcance al desplazar la página. Pendientes publicación del piloto y comprobación en el teléfono.

P-ME-113. Una versión recuperada conserva su acuse y oculta envío y autorización mientras coincide con la recibida. Al editar se ofrece una nueva versión. En Edge con un registro simulado se verificaron apertura, edición, reversión y cero llamadas de envío al intentar reenviar la original. Pasaron las nueve pruebas del modelo y transporte.

P-ME-114. Miguel comunica que la recuperación parece funcionar. Registrada la secuencia acordada para limpiar y cargar después de comprobar el aislamiento con la cuenta de Octavio. Contactos guardados en private/, excluido de Git. Sin operaciones en Supabase en este paso.

P-ME-115. Completado y cotejado el contacto privado de Daniel para I006.

P-ME-116. Evaluada la alternativa MariaDB para crecimiento futuro. La PWA depende de Auth, permisos por propietario, Storage privado y funciones PostgreSQL. Propuesta: medir base, archivos y transferencia tras cargar las fichas, y evaluar primero el NAS como destino de copias restaurables. Sin medición de consumo ni prueba de conexión al NAS en esta evaluación.

P-ME-117. Miguel optó por mantener Supabase para que los participantes entren con su correo sin incorporarse a la red privada. La decisión cierra la evaluación de MariaDB para este piloto.

Nota editorial (2026-11-17, P-ME-138): en este bloque de SMTP y prueba de Octavio, B100–B105, las referencias históricas P-ME-086–095 corresponden ahora a P-ME-139–148. Véase [concordancia](prompts/CONCORDANCIA-MIGUEL.md); se conservan las anotaciones originales.

## B100 — Opciones de SMTP para el piloto

Registro: 2026-11-12. Prompt P-ME-086. Contrastadas las opciones con documentación oficial de Supabase, Google y Microsoft. Se distingue el acceso del asistente al buzón de la configuración SMTP del servicio. Propuesta preliminar: Gmail si la cuenta admite contraseña de aplicación y verificación en dos pasos; Outlook.com exige OAuth2 y no se presupone compatibilidad directa con usuario/contraseña SMTP. Guía de campos privados añadida a docs/SEMILLERO-V0.md. No se accede al correo, se generan credenciales ni se envían mensajes; no hay decisión de proveedor ni activación del envío. Cambio exclusivamente documental; se conservan las verificaciones técnicas de B098/B099, sin repetirlas ni atribuir nuevas pruebas de correo.

## B101 — Evidencia recibida de acceso de Octavio y contraste de permisos

Fecha de registro: según contexto del cliente 2026-11-12; la actualización del entorno señala 2026-11-13. Prompts: P-ME-087–089. Se recibe captura de «Prueba de acceso de Octavio»: la pantalla informa sesión verificada y descarga ajena denegada, con HTTP 400 y Object not found. No se atribuye a esa captura por sí sola una prueba concluyente de autorización: una ruta inexistente podría producir un mensaje semejante.

Inspección remota exclusivamente de lectura en el proyecto Supabase ya autorizado: bucket originales privado, un objeto y un propietario, dos versiones de semillas (una con referencia a adjunto). La política SELECT sigue limitando lectura a la carpeta cuyo primer componente coincide con auth.uid(). Contraste SQL sobre el mismo objeto existente: cuenta propietaria ve un registro; cuenta de Octavio ve cero. Cuentas distintas; transacción READ ONLY finalizada con ROLLBACK. No se consultó el contenido documental, se enviaron correos ni se modificaron usuarios, objetos o permisos.

Fuentes técnicas contrastadas: documentación oficial de errores Storage (https://supabase.com/docs/guides/storage/debugging/error-codes) y código de errores del servicio (https://github.com/supabase/storage/blob/master/src/internal/errors/codes.ts). Se conserva la distinción entre invisibilidad del metadato por RLS y descarga HTTP de bytes; no se probó la descarga del propietario en este encargo.

Miguel identifica el artefacto como un ZIP en private, conservado en la laptop. Esta copia no contiene private ni ZIPs; se respetan las exclusiones y no se exploran proyectos hermanos. P-ME-089 aplaza la revisión del artefacto hasta disponer de él en Fragaria. Pendiente: revisar ruta y tratamiento de errores del ZIP, cotejar descarga HTTP y huella del mismo archivo para el propietario y confirmar el rechazo con la identidad de Octavio. No se cierra T009 ni se cambian los indicadores de acceso a partir de esta evidencia parcial. Cambio documental; no se repiten pruebas de software que no ha cambiado.

## B102 — Batería de pruebas cerrada por confirmación de Miguel

Prompt: P-ME-090. Miguel confirma que el trabajo ya se realizó en Fragaria y que la prueba de Octavio constituye el cierre de la batería. Se acepta este cierre y queda superado el pendiente de B101 de volver a solicitar o repetir esa revisión. Se conserva la captura recibida y el contraste de permisos observado directamente en B101.

Procedencia: cierre comunicado por Miguel sobre la ejecución en Fragaria; no se atribuye a este equipo una nueva ejecución, revisión del ZIP ni cotejo HTTP que no se hayan realizado aquí. Fetch del remoto al recibir la confirmación no aporta commits nuevos con el artefacto privado; eso no invalida el cierre comunicado ni exige que el ZIP privado se publique. No se cambian indicadores de configuración ni código de la aplicación como consecuencia de este registro.

La batería de pruebas queda cerrada según la confirmación del responsable. La revisión/aprobación del PR #15, su eventual integración y comprobación de publicación son pasos distintos; esta confirmación no autoriza una fusión. Las comprobaciones documentales del índice y la entrega de este registro no se presentan como pruebas adicionales de la PWA.

## B103 — Alcance del protocolo de acceso cruzado aportado por Miguel

Prompt P-ME-091. Miguel aporta el procedimiento enviado a Octavio: un adjunto de la idea de Miguel, página HTML distribuida en ZIP, autenticación con el correo propio de Octavio y comprobación de acceso al adjunto; se solicita compartir únicamente resultado y estado HTTP, excluyendo el código de acceso. Se vincula este protocolo con la captura P-ME-087 y el cierre confirmado en P-ME-090/B102.

El resultado esperado es rechazo de la descarga del adjunto ajeno. La captura comunica ese resultado (HTTP 400, Object not found); el contraste de B101 respalda el aislamiento del metadato del objeto. Alcance documentado: adjunto privado concreto e identidad de Octavio. No se extiende automáticamente a todos los archivos, a la lectura del registro completo de semillas ni a todos los canales de acceso. La batería continúa cerrada conforme a Miguel; no se solicita repetirla ni se ejecutan autenticaciones o envíos en nombre de Octavio. No se guardan códigos de acceso ni se incorporan ZIPs privados al repositorio.

Verificación documental B103: check_repo revisa 224 archivos sin incidencias. diff --check señala un espacio final en la primera línea del texto aportado en P-ME-091; se conserva deliberadamente para registrar literalmente el mensaje. Sin cambios de software ni nuevas pruebas de acceso.

## B104 — Pull y comprobación de ramas remotas para recuperar contexto

Prompts P-ME-092 y P-ME-093. Estado, ramas y worktrees inspeccionados; archivos ajenos sin seguimiento preservados. Ejecutados git fetch origin y git pull --ff-only origin miguel/semillero-v0: ya actualizado en c014a24. Refs remotas cotejadas directamente con git ls-remote --heads origin: solo main (4db5bcf), miguel/objetivos-aprendizaje (f14e07a) y miguel/semillero-v0 (c014a24). Refspec confirma seguimiento de todas las ramas remotas. No hay nuevos commits publicados que permitan recuperar el desarrollo referido desde Fragaria.

Falta identificar la rama alterna y confirmar si ya se publicó en este remoto. No se presume que la ausencia remota implique ausencia de trabajo en la laptop. Sin fusiones, cambios de rama, pruebas nuevas ni modificación de main. Registro local de esta consulta, pendiente de conciliar con la rama que indique Miguel antes de crear otro commit documental.

Actualización B104/P-ME-094: Miguel confirma que la rama alterna es miguel/semillero-v0. Nuevo fetch y pull --ff-only de esa rama: ya actualizada; HEAD y remoto en c014a24, divergencia 0/0. No se recibe contexto adicional desde Fragaria. Se mantiene la distinción entre cambios versionados/publicados y archivos de private excluidos de Git; no se vuelve a solicitar identificar la rama.

## B105 — Ticket documental para retomar la prueba en Fragaria

Prompt P-ME-095. Creado y devuelto por GitHub como abierto el issue #16: https://github.com/equihuam/Seminario-IIE-3T/issues/16. Copia local en docs/tickets/016-prueba-octavio-fragaria.md. Incluye protocolo, mensaje literal de la captura y estado HTTP, contraste SQL de permisos, ubicación del ZIP privado y tareas para conciliar la evidencia ya obtenida en Fragaria. Conserva el cierre de la batería confirmado por Miguel; el ticket es revisión documental posterior, no encargo de repetir pruebas ni de ejecutar una sesión de Octavio.

Sin códigos de acceso, contraseñas, tokens, correos personales ni ZIPs adjuntos al issue. Se mantiene private fuera de Git. Relacionado con PR #15 y T009; no se autoriza fusión. Se incorporan al registro versionable las aclaraciones P-ME-092–094/B104 que estaban locales, junto con el nuevo ticket. No cambian el blog ni el software; solo se comprueba el índice de esta entrega documental.

2026-11-13 · P-ME-118 · GitHub #16. Cerrada la batería de acceso cruzado de T009 para el adjunto probado. Fragaria conserva el acuse de la versión 1 con descarga del propietario verificada por SHA256. El HTML del ZIP de navegador usa la misma ruta y verifica la cuenta distinta. El ticket de oficina documenta la captura de Octavio (HTTP 400 · Object not found) y el contraste RLS sobre el objeto existente. Nombre y huellas en private/t009/conciliacion-16.txt. Próximo paso: respaldo de tablas y adjuntos antes de la limpieza y carga. Las referencias históricas P-ME-086–095 y B100 en adelante se interpretan por procedencia y título cuando sus números coinciden entre oficina y Fragaria.

P-ME-119. Respaldo relacional del proyecto a las 19:34 UTC del 13 de noviembre, restaurado con comparación de filas en PGlite (2 semillas, 2 versiones, 0 revisiones, 0 avisos, 0 entradas de historial). Storage lista un objeto de 59 bytes. Copia del contenido sintético reconstruida a partir del original reproducible y cotejada tras extraer el ZIP con la huella de la versión previamente descargada. Pendiente lectura actual del objeto vía Storage. Se identificaron ambos IDs de prueba y seis fichas en el índice público, con fuentes y autorías en el lote privado. No se han eliminado ni importado filas. El JSON privado disponible contiene acceso PostgreSQL y clave publicable. Para seguir mediante las API administrativas de Storage y Auth se solicitó acceso de servidor.

2026-11-13 · P-ME-120 · Piloto local de Lecturas. Se añadió un servidor de ensayo en scripts/lecturas que usa el tablero de blog/app, SQLite local y el artículo de perspectiva de Saltelli et al. (2024), DOI 10.1002/wcc.915. Se cotejaron autoría, referencia y resumen con la página 1 del PDF adjunto. Pregunta didáctica propia. En Edge, dos contextos separados (390 px y escritorio) completaron propuesta, comentario, acuerdo, recarga y navegación desde Agenda sobre una base temporal. Verificada la ficha inicial en el servidor local 8765. El piloto simula atribución y coordinación. Pendiente valoración del grupo e integración autenticada para uso remoto. Sin despliegue.

2026-11-13 · P-ME-121–122 · Lecturas compartidas. Migración transaccional aplicada al Supabase existente; se verificó la lectura de Saltelli bajo el rol authenticated y los dos UUID de Auth con permiso de coordinación. Tabla de miembros privada, autoría derivada de sesión, un acuerdo por ficha. Trece pruebas Node pasaron, incluido el aislamiento de anónimos y no miembros y el debate entre miembros. Se probó en Edge el acceso por correo del archivo portátil y la denegación HTTP 401 de la API real sin sesión. Los códigos de correo y el recorrido entre equipos quedan a los participantes. Se preparó el paquete de la PWA y el HTML portátil. El sitio dash-seminario-iie respondió 200 con la versión previa. Sin despliegue Netlify. El control completo del blog se detuvo en renv por dependencias ausentes; sin incorporar salida de Quarto.

2026-11-13 · P-ME-123 · Publicación de Lecturas verificada. En Edge, la portada de dash-seminario-iie redirigió a /app/; con el servicio conectado, la pestaña abrió Lecturas y el acceso por correo quedó habilitado. Verificado también /app/#lecturas en una página nueva. Supabase respondió 401 a la consulta anónima. En transacción de solo lectura, ambas identidades de Auth confirmadas vieron la ficha con DOI 10.1002/wcc.915 bajo sus políticas y tuvieron permiso de coordinación. La prueba con códigos de correo e intercambio real corresponde a los participantes.

2026-11-13 · P-ME-124 · Saltelli et al. (2024), Bring digital twins back to Earth, DOI 10.1002/wcc.915. Cotejo de metadatos con Crossref y con la portada del PDF consultada al preparar Lecturas. Búsqueda por DOI, título y Saltelli sin registro coincidente. Alta de UCRDH3KH en Seminario IIE-3T (6712171), colección Seminario (JGFMANF9). Verificados el registro, once autores, DOI y pertenencia mediante dos lecturas de la API web.

2026-11-13 · P-ME-125 · Enlace bibliográfico opcional en Lecturas. Migración 202611130002 aplicada; la ficha existente de Saltelli conserva el DOI y enlaza UCRDH3KH en Zotero. Lectura e inserción temporal probadas en Supabase con los permisos de Miguel y Octavio, con reversión de los ensayos. En Edge se verificó el paquete con API simulada: enlace inicial, rechazo de otro grupo y guardado de propuesta con enlace canónico. Archivos de Lecturas y service worker cotejados por SHA-256 entre fuentes y carpeta de entrega. Preparados apps/_pwa-control-clase y output/Tablero-Lecturas.zip para despliegue manual.

2026-11-13 · P-ME-126 · Recordar este equipo. Casilla opcional al ingresar el código, restauración por navegador y proyecto, renovación al usar la sesión y cierre con alcance local. Pasaron 15 pruebas Node, incluidas rotación concurrente, falla transitoria y revocación. En Edge con API simulada se comprobó recuperación al recargar y eliminación al cerrar sesión y recargar. Carpeta del piloto y ZIP actualizados para Netlify. Pendiente despliegue y comprobación con cuentas reales.

2026-11-14 · P-ME-127 · Miguel aportó la captura de la pantalla de Octavio correspondiente a T009. Mensaje visible: «Sesión verificada. Descarga ajena denegada. HTTP 400 · Object not found». Copia privada cotejada por SHA-256 con el archivo recibido y asentada en private/t009/conciliacion-16.txt como evidencia del ensayo ya cerrado.

2026-11-14 · P-ME-128 · Netlify verificado en Edge. Tras simular el envío del código, la PWA desplegada mostró «Recordar este equipo» y conservó la sesión de ensayo al recargar. Supabase devolvió la ficha Saltelli y UCRDH3KH bajo los permisos de Miguel y Octavio. Con esos datos en el navegador, «Abrir en Zotero» solicitó el registro correcto del grupo en otra pestaña. Sin sesión de Zotero, el sitio redirigió a su formulario Login. Pendiente visualización con las cuentas personales del grupo.

2026-11-17 · P-ME-129 · Entrega del piloto para revisión en PR #15. Quarto reejecutó R y Python y verificó 24 páginas, enlaces y límites de publicación con scripts/site.py check. Entorno renv consistente con sandbox de renv desactivado para esta ejecución. Pasaron 15 pruebas Node y 13 Python. Se prepara la rama del tablero con la PWA regenerada, migraciones, utilidades y registros. La fusión queda a cargo de Miguel.

2026-11-17 · P-ME-130 · Propuestas de Lecturas desde Zotero. Pull por avance rápido de miguel/semillero-v0 hasta aa23a21 antes de editar, conservando archivos ajenos. El formulario reemplaza título, cita, URL y enlace opcional por búsqueda por título y selección obligatoria del catálogo del grupo 6712171. Conserva question como asunto/pregunta; processing es un campo explícito de dinámica propuesta. No se reutilizan los fragmentos históricos ni se alteran acuerdos.

Catálogo de 21 referencias leído mediante GET a Zotero Desktop, sin consultar adjuntos ni escribir en Zotero. La credencial web del grupo no estaba disponible en este equipo; se utilizó la API local ya habilitada tras abrir Zotero instalado. Metadatos en instantánea .local excluida de Git y tabla reading_references accesible solo a miembros de Lecturas. Migración 202611170001 aplicada y sincronización cotejada por lectura posterior. El servidor exige clave activa y dinámica, toma los metadatos y conserva la versión Zotero. Añadir una referencia al grupo exige sincronizar después el catálogo; la fecha y el paso están visibles, sin afirmar actualización automática.

Verificación: 17 pruebas Node/PGlite y 13 Python correctas. Prueba en Supabase real con la identidad SQL de un miembro existente: selección válida, metadatos y versión correctos; clave ausente/desconocida y dinámica vacía rechazadas. Transacción revertida y número de propuestas cotejado, sin conservar el ensayo. Navegador con transporte simulado y referencias ficticias: filtro sin acentos, títulos duplicados, cita de comprobación, guardado de clave/asunto/dinámica y bloqueo sin coincidencias; móvil a 320 px sin desbordamiento horizontal y revisión visual en escritorio. No se enviaron códigos de correo ni se guardaron propuestas reales como ensayo de interfaz.

scripts/site.py check con RENV_CONFIG_SANDBOX_ENABLED=FALSE de esta ejecución: renv consistente, pip correcto, R/Python reejecutados y 24 páginas verificadas. Node 20.10.0 y Python 3.12.3; sin cambios de dependencias. Diferencias incidentales de recursos/listado/bibliotecas generadas restauradas desde HEAD; check_site final correcto. Fuente y salida de la aplicación cotejadas byte por byte; SVG canónico conservado. Carpeta output/lecturas-zotero/netlify, ZIP Tablero-Lecturas-Zotero.zip y HTML portátil Lecturas-IIE.html preparados; módulos del catálogo cotejados con fuentes. Captura de interfaz con datos ficticios en output/lecturas-zotero/formato.png. Fuentes de operación y actualización del catálogo en scripts/lecturas/README.md. Pendientes: actualizar el despliegue manual de Netlify y prueba con sesión personal; no se confunden con la validación SQL ni se ejecuta fusión a main.

Entrega P-ME-130: commit 6d3e771 publicado en origin/miguel/semillero-v0 y SHA remoto cotejado. PR #15 actualizado manteniendo título, base main y autoría del flujo existente; describe selector, catálogo, pruebas y despliegue pendiente. Índice de 264 archivos y diff --check correctos. Paquete ZIP cotejado con los módulos fuente, sin catálogo privado ni credenciales. No se fusionó ni se desplegó en Netlify. La guía de Lecturas presenta primero el flujo vigente y conserva el piloto SQLite como antecedente.

2026-11-17 · P-ME-131 · Vínculo a la biblioteca grupal de Zotero añadido al formulario de Lecturas con la URL indicada por Miguel; abre otra pestaña. Service worker v0-16 y guía actualizados. scripts/site.py check reejecutó R/Python y verificó 24 páginas; comprobación final del sitio y sintaxis JavaScript correctas. Fuentes, salida y módulo del ZIP cotejados; vínculo comprobado también en el módulo incorporado del HTML portátil. Paquete actualizado en output/lecturas-zotero-vinculo, pendiente de despliegue manual. Sin cambios en Supabase ni en Zotero.


2026-11-17 · P-ME-132 · Sincronización con Caahuate de miguel/semillero-v0. Incorporados los tres commits remotos hasta d06f464 y conservados ambos registros al resolver los conflictos documentales. La instrucción local se numera P-ME-132 para conservar los identificadores P-ME-130 y P-ME-131 ya publicados.

2026-11-17 · P-ME-133 · Pull por avance rápido de miguel/semillero-v0 hasta 2102183, conservando d06f464 y archivos locales ajenos. apps/_pwa-control-clase no estaba en Git: preparada desde la salida vigente mediante scripts/prepare_netlify_pilot.py para sincronizarla también con Fragaria. Conserva selector Zotero, asunto, dinámica, vínculo grupal y service worker v0-16; recursos públicos cotejados con blog/_site/app y 24 páginas verificadas con check_site. Se incluyen solo archivos públicos de la lista de preparación, sin catálogo privado ni credenciales privadas. Pendiente despliegue manual por Miguel.

2026-11-17 · P-ME-134 · Cierre para retomar en Fragaria. Rama miguel/semillero-v0 comprobada en 5dae3ce, sin cambios pendientes en archivos versionados y alineada con origin tras fetch. Registro de cierre añadido; archivos locales ajenos y paquetes de output conservados sin incorporarlos. El piloto público ya está versionado en apps/_pwa-control-clase.

2026-11-17 · P-ME-135 · Diagnóstico de convergencia. Tras fetch, semillero-v0 coincide con origin en 578ba09. mapa-iie-pixeles (92a6880) es ancestro, con cero commits exclusivos y 22 posteriores en semillero. La carpeta principal conserva nueve archivos versionados modificados y materiales del mapa sin seguimiento. El pull previo actualizó exclusivamente el worktree semillero-preview. La copia apps de la raíz contiene v0-14 y formulario de enlace manual; el worktree contiene v0-16 y reading-catalog.mjs. El PPTX local y el publicado en semillero tienen 17 diapositivas y SHA-256 idéntico; sin embargo, semillero conserva constructor y verificador antiguos, y su verificador falla al exigir 16 diapositivas sobre el PPTX publicado. Los generadores del mapa y las dependencias cartográficas están pendientes de incorporación. P-ME-061–064 identifican textos diferentes en los dos registros. Se requiere reconciliación por adición y procedencia. SVG canónico idéntico. Diagnóstico documental; pendientes consolidación y elección de carpeta habitual.


## Antecedentes conservados de mapa-iie-pixeles

Registro incorporado el 2026-11-17. Los IDs de esta sección se interpretan con prompts/miguel-mapa-iie-pixeles.md y la copia de Fragaria sobre 92a6880. El estado vigente de la consolidación se registra en P-ME-136.

## B084 — Figura de IIE por píxel a partir de GeoTIFF originales

Fecha de registro: 2026-10-12. Prompt: P-ME-061. Rama miguel/mapa-iie-pixeles creada desde main actualizado por avance rápido a 92a6880. Figura SVG editable y PNG en presentaciones/img/iie-2018-pixeles-holdridge.*, con generador Python, metadatos/huellas JSON y guía presentaciones/figura-iie-pixeles.md. Mapa nacional real de 2018, ventana de 64 celdas nativas, clases Holdridge 18/22 y esquema de índices anidados con θ global. Paleta propuesta; códigos sin nombres inventados. Se distingue celda IIE de 250 m de la resolución Holdridge aproximada de 850 m. Roles ilustrador y revisor conceptual en esta conversación; sin revisión independiente.

Verificación observada: .venv/Scripts/python.exe presentaciones/crear-figura-iie-pixeles.py concluye con código 0; lectura completa de 30 971 405 celdas válidas del IIE, rango 0–1, 64 valores exactos respecto de la ventana original y 64 clases cotejadas con consultas directas al GeoTIFF Holdridge. SVG XML válido y SVG/PNG menores de 5 MiB. Revisión visual de PNG completo: corregidos rótulo sobre mapa y superposición de encabezados del acercamiento; exportación final inspeccionada sin recortes ni superposiciones. Advertencia inicial al colorear NoData extremo corregida en la copia de visualización; ejecución final sin esa advertencia. La primera prueba de importación de rasterio se adelantó a la finalización de pip y falló por DLL; instalación completada y ejecuciones posteriores correctas.

Dependencias cartográficas instaladas exclusivamente en .venv y registradas en requirements.in/requirements.lock.txt; pip check sin conflictos. Python, GDAL y bibliotecas en el JSON. No se estima nuevamente el IIE, no se valida científicamente el raster ni se recupera su posterior. Originales y SVG canónico preservados. PPTX v4/v5 y blog sin modificar; sin commit, push, fusión o publicación. Pendientes: valoración docente, catálogo nominal Holdridge y eventual incorporación a presentación. No se ejecuta site.py check porque no cambió el blog ni se prepara commit editorial; control del índice existente y revisión de archivos nuevos por separado, sin preparar índice de entrega.

Control final B084: scripts/check_repo.py pasó sobre los 176 archivos del índice existente; los cinco archivos nuevos de la figura pasan por separado la misma política de tamaño y patrones. git diff --check sin errores de espacios; avisos de normalización CRLF/LF. SVG canónico cotejado byte a byte contra HEAD, idéntico.

## B085 — Figura ajustada por Miguel incorporada a v5

Fecha de registro: 2026-10-12. Prompt: P-ME-062. Se conservan SVG y PNG ajustados por Miguel (cuña de ampliación, retirada de «Detalle» y su línea), con huellas en presentaciones/img/iie-2018-pixeles-holdridge-edicion.json. La figura se incorpora como diapositiva 12 completa en output/Introduccion-iie3t-redes-bayesianas-v5-mapa-pixeles.pptx, 17 diapositivas, entre el mapa nacional y los plates anidados. Se preservan v5 y v5mig locales. La fuente v5 se coteja por SHA-256 antes/después, idéntica. El generador cartográfico escribe ahora con sufijo -base para evitar sobrescribir el ajuste manual; el JSON previo documenta los datos, no una regeneración de la edición de Miguel.

Autoría de la nueva diapositiva con Artifact Tool; inserción de sus partes en el paquete original mediante insertar-slide-pptx.py para preservar maestros, objetos y relaciones de las diapositivas previas. Numeración posterior desplazada. Constructor completo y verificador v5 actualizados; el constructor no reproduce otros cambios manuales del PPTX. Notas con procedencia, resoluciones 250/≈850 m, lectura del índice, significado de la cuña y ejercicio. La imagen incrustada es raster; el SVG editable permanece externo. Rótulos pequeños requieren acercamiento para lectura fina en proyección.

Verificaciones: finalizador de integridad, geometría, fuentes e importación completado con recibo en .local/slides-intro/v5-mapa-pixeles/validation.json; 17 renders exportados. .venv/Scripts/python.exe presentaciones/verificar-v5.py pasa: 17 diapositivas/notas, 13 conectores anclados, 3 discontinuos, 3 tablas nativas, posterior [0.8,0.2], imágenes originales y PNG aprobado preservados. Comparación visual computada: once renders idénticos byte por píxel; los cinco posteriores difieren exclusivamente en el rectángulo de numeración. Nueva diapositiva inspeccionada a tamaño completo y montaje general revisado. No se inspeccionó en PowerPoint nativo.

Incidencias resueltas: la relación de imagen del paquete de inserción usaba una ruta absoluta OOXML y se corrigió su resolución; primer intento de finalización sin RUNTIME_NODE_MODULES falló antes de entregar. Configurada la variable, el recibo y los 17 renders se completaron. Node cerró con código 1 después de reportar los productos, sin diagnóstico adicional, igual que en construcciones anteriores; no se presenta ese cierre como código 0. Verificación independiente del PPTX con Python: código 0. git diff --check sin errores (avisos CRLF/LF). Sin cambios al blog, commit, push, fusión ni publicación.

## B086 — Nombre consolidado de v5 después de la limpieza local

Fecha de registro: 2026-10-12. Prompt: P-ME-063. Miguel comunica eliminación de variantes y renombrado del entregable con mapa de píxeles a Introduccion-iie3t-redes-bayesianas-v5.pptx. Comprobado que es la única variante v5 en output y que su SHA-256 coincide con el recibo final de B085. Actualizados nombre por defecto del constructor/verificador, referencia vigente de presentaciones/README y PLAN. Nombres antiguos conservados en entradas históricas. Las utilidades de inserción requieren ahora V5_SOURCE_16 explícito y la fase de preparación rechaza fuentes distintas de 16 diapositivas, evitando tratar la v5 consolidada como fuente anterior.

Verificación: .venv/Scripts/python.exe presentaciones/verificar-v5.py pasa con 17 diapositivas/notas, 13 conectores anclados, 3 discontinuos, 3 tablas y figura aprobada preservada; comparación SHA-256 idéntica a la entrega anterior. git diff --check sin errores, con avisos CRLF/LF. No se modifica el PPTX ni se regenera la figura; no se ejecutan las utilidades históricas de inserción. Sin commit, push o publicación.

## B087 — Propuesta de sección Lecturas para la PWA

Fecha de registro: 2026-11-13. Prompt: P-ME-064. A partir de la sugerencia de Octavio, se propone una pestaña junto a Agenda para sugerir referencias, debatir su pertinencia y acordar una discusión o aplicación vinculada a un objetivo. Se consultaron la navegación local, la pauta de elección del semillero y el destino bibliográfico en Zotero. Pendiente de valoración por el equipo antes de implementar.

2026-11-17 · P-ME-136 · Consolidación del mapa en semillero-v0. Fuentes, figura aprobada, metadatos y dependencias cartográficas incorporados. El registro local de prompts se conserva en prompts/miguel-mapa-iie-pixeles.md; la decisión cartográfica ocupa D31. El verificador actualizado pasa sobre la presentación publicada de 17 diapositivas, preservando figura y originales. El generador cartográfico fue reejecutado en Fragaria con los GeoTIFF locales: 64 valores y clases cotejados, rango 0–1 y salidas base separadas. La imagen original de México se recupera por SHA-256 desde el PPTX publicado. Los originales y las salidas base continúan locales.

Verificación P-ME-136: 17 pruebas Node y 13 Python correctas; scripts/site.py check reejecutó R/Python y verificó 24 páginas y enlaces. El constructor JavaScript pasa comprobación de sintaxis; se verifica el PPTX publicado y se regenera la base cartográfica, sin declarar una reconstrucción completa del PPTX. En la carpeta habitual se conserva un respaldo privado de 47 archivos con huellas y un stash identificado de los cambios originales.

2026-11-17 · P-ME-137 · Revisión documental sobre 076ed8a. Encabezados P-ME-120–136 consecutivos, sin huecos ni duplicados en ese tramo. P-ME-130, 131, 133 y 134 cotejados con la conversación disponible; P-ME-132 incorporado por 2102183 y P-ME-135–136 por 076ed8a, procedentes de otro contexto y sin transcripción original aquí para cotejo independiente. La historia conserva d06f464, 5dae3ce y 578ba09 como antecedentes. Detectada colisión histórica no resuelta: P-ME-086–095 aparecen dos veces en prompts/miguel.md con asuntos diferentes. Los IDs P-ME-061–064 del mapa se conservan en archivo separado con advertencia explícita. No se renumeran ni se corrigen registros históricos durante este diagnóstico. P-ME-137 añadido como instrucción de esta revisión.

2026-11-17 · P-ME-138 · Regularización de las segundas apariciones de P-ME-086–095 como P-ME-139–148. Textos originales conservados y cotejados por igualdad de todos los bloques text antes/después; encabezados P-ME únicos. Concordancia por asunto y aclaraciones junto a bitácora, plan, guía SMTP y ticket local; sin cambios a citas originales, software ni issue remoto. P-ME-137 y su diagnóstico previo se conservan como antecedentes.

2026-11-17 · P-ME-149 · Control de unicidad incorporado a scripts/check_repo.py sobre los bytes del índice: detecta duplicados de encabezados dentro de un archivo y entre registros canónicos, e informa ambas ubicaciones. Ignora comentarios, código y referencias del cuerpo; el archivo histórico del mapa conserva un ámbito explícito separado y también se comprueba internamente. Hook existente reutiliza el control. Workflow repository-policy añadido para pushes y PRs; su ejecución remota queda pendiente del envío y no se configura protección de ramas. Pasaron 16 pruebas Python, incluidas regresiones de colisión entre archivos, índice distinto de copia de trabajo, ejemplos y archivo histórico. Documentada activación del hook en cada equipo y límite de concurrencia sin reserva de números.

2026-11-17 · P-ME-150 · GitHub Actions consultado mediante API: ejecución 44196503847, workflow Revisión del repositorio, evento push, commit 081e99f517302a0d3617c30467ad2a075d209f0e, completada con success. Rama miguel/semillero-v0 alineada 0/0 con origin tras fetch, sin modificaciones versionadas pendientes antes de registrar esta verificación; archivos locales ajenos sin seguimiento preservados. Evidencia: https://github.com/equihuam/Seminario-IIE-3T/actions/runs/44196503847. Se registra y sincroniza el cierre para retomar en Fragaria.

2026-11-17 · P-ME-151 · Navegación agrupada del blog. Se conservan los siete destinos existentes en Empezar, Actividades y Fundamentos, y se añade acceso directo al Tablero. El aviso del Semillero explica el acceso con correo habilitado, el envío desde Mi semilla y la confirmación previa a publicación. scripts/site.py check terminó correctamente: 24 páginas y enlaces, con ejecución de R/Python; avisos de configuración regional de R. Edge/Playwright comprobó desplegables, destinos visibles y enlace al Tablero a 1366 y 390 px; captura móvil revisada. La tabla del índice presenta un pequeño desbordamiento móvil preexistente (HTML de tablas idéntico a main); el menú y el aviso caben. Fuentes y salida regenerada preparadas para PR; Miguel realizará el merge. No se modifica el SVG original ni la PWA.

2026-11-17 · P-ME-152 · Tablero versión 1 aprobado por Miguel y Octavio para participantes, según comunicación de Miguel. Rótulo visible, aviso del Semillero y guía de entrega actualizados; caché pública incrementada, sin cambiar el esquema ni las claves de almacenamiento de datos. Blog regenerado: scripts/site.py check correcto (24 páginas y enlaces, ejecución R/Python). Paquete regenerado mediante prepare_netlify_pilot.py, incluida comprobación de la presentación publicada, y copiado a apps/_pwa-control-clase. Las 17 pruebas Node pasan después de instalar la dependencia fijada en tests/semillero (primer intento: 13 correctas y dos archivos de pruebas sin dependencia PGlite). Aprobación de uso atribuida a los docentes, sin equipararla a validación científica. Publicación del blog pendiente del merge de Miguel; Tablero independiente pendiente de carga manual en Netlify.

2026-11-17 · P-ME-153 · Conflictos del PR #18 resueltos al incorporar origin/main (74d1766, integración del PR #17) en miguel/menu-blog. Los conflictos afectaban únicamente añadidos de BITACORA.md, PLAN.md y prompts/miguel.md. Conservados los registros de ambas ramas, la corrección histórica de IDs y la comprobación automática; los nuevos prompts P-ME-151–153 mantienen IDs únicos. Fuentes del menú y Tablero v1 cotejadas sin alteraciones. Verificación: 16 pruebas Python correctas; scripts/site.py check reconstruyó y verificó 24 páginas y enlaces con ejecución R/Python. PR pendiente del merge de Miguel.

2026-11-18 · P-ME-154 · ZIP de tutoriales copiado íntegro a tutorials/entrega-codex-seminario-iie-3t-tutoriales-20261118.zip (20 305 bytes), en miguel/recepcion-tutoriales desde main actualizado (20a8836). SHA256 de origen y copia coincidentes: 4a278a6fd4e13682a072189d7f0accab91f36013b1b42b4c0b14cd93dcefe913. Original preservado; sin extracción, revisión del contenido ni ejecución. Revisión y procesamiento pendientes. ZIP local excluido por la regla existente *.zip; sin commit, push ni cambios al blog.

2026-11-18 · P-ME-155 · Comprobado el cambio de nombre de tutorials/ a tutoriales/, ya presente al iniciar la verificación. ZIP conservado con el mismo SHA256 de P-ME-154; referencia vigente añadida al plan e historial preservado. Sin extracción ni procesamiento.

2026-11-18 · P-ME-156 · Revisión propia del PR #19 (980505d, base main 20a8836), abierto y en borrador. Seis archivos web locales idénticos byte a byte al ZIP original, pero fuera del PR y con carpeta tutoriales duplicada. Doce enlaces locales Markdown comprobados en el árbol del PR; HTML sin IDs duplicados, referencias locales rotas ni destinos de copia faltantes; sintaxis JS correcta y política por archivo sin incidencias. Actions 44386434978 completada con success; no cubre archivos locales sin seguimiento. Documentados los obstáculos y criterio de cierre en docs/REVISION-PR19-TUTORIALES.md. Sin cambios al material, sin render del blog ni prueba visual; no hubo commit, push, fusión o publicación. El PR actual no introduce cambios al blog.

2026-11-18 · P-ME-157 · Revisión del PR #19 (980505d), borrador sin conflictos con main. Solo cambia README y añade dos guías; no incorpora aún las seis fuentes web. En Fragaria existen sin seguimiento bajo tutoriales/tutoriales/antigravity/web; los seis archivos coinciden byte a byte con el ZIP adjunto original (SHA256 de P-ME-154). HTML/CSS/JS/favicon coinciden con Netlify. Enlaces relativos y anclas comprobados, sin IDs duplicados; 14 URL externas respondieron 200 y github.com/signup respondió 403 al cliente automático. Edge local a 1366 y 390 px: sin desbordamiento ni errores JS; tema y menú móvil/Escape comprobados; captura móvil revisada. Pendientes propuestos: corregir ubicación al incorporar, registrar procedencia, ajustar revisión independiente, flujo Git de avance rápido y puntos finales en encabezados. Se conservan cambios locales, originales, ramas y worktrees. Sin merge, commit, push, publicación ni reconstrucción Quarto; solo revisión y adición de este registro. No se ejecutó el tutorial dentro de Antigravity.

2026-11-18 · P-ME-158 · Organización de tutoriales aplicada en miguel/recepcion-tutoriales conservando los cambios previos. Importados los dos README del PR #19 (980505d), catálogo enlazado desde README, seis fuentes web ubicadas en tutoriales/antigravity/web. Respaldo íntegro cotejado antes de retirar el nivel duplicado, con manifiesto de originales y adaptaciones. Corregidas ambigüedad de revisión independiente, actualización Git, puntuación de encabezados, referencia no verificada de video y alcance de autoría/licencia. Edge a 1366/390 px: navegación, menú/Escape/destinos, tema y siete botones de copia correctos; sin desbordamiento ni errores JS, capturas revisadas. Enlaces locales, anclas, IDs, huellas y política por archivo correctos; node --check correcto. Originales de Git/Zotero, SVG, blog y Tablero intactos. No se reconstruyó Quarto ni se ejecutó la práctica en Antigravity. Sin commit, push, merge ni despliegue; pendiente llevar la adaptación revisada al PR #19.

2026-11-18 · P-ME-159 · Preparada entrega del catálogo y las seis fuentes adaptadas para el PR #19. Se reejecutó la verificación de enlaces locales, anclas, IDs, huellas, encabezados y política por archivo con resultado correcto; fuentes canónicas y blog intactos. Se conservan los registros de recepción y revisión. La comprobación del índice se ejecuta mediante el hook antes del commit; no se reconstruye Quarto porque no hay cambios del blog. Miguel realizará el merge tras revisar el PR actualizado.

2026-11-18 · P-ME-160 · Al retomar el encargo se observa que P-ME-159 ya dejó la entrega en a99bc02 y en la cabeza remota del PR #19. GitHub confirma PR abierto, fuera de borrador, fusionable y con base main; Actions 44430282872 completada con success sobre a99bc02. Fetch actualizado; se conserva el alcance entregado (catálogo y tutorial independiente), sin añadir cambios al blog. Se registra esta comprobación mediante commit y push; la fusión sigue a cargo de Miguel y el despliegue independiente queda pendiente.

2026-11-18 · P-ME-163 · Página Tutoriales y fichas añadida al menú Empezar, catálogo temático y preparación. Nueva guía Git/GitHub para participantes, ayuda contextual junto al paso Git y fichas públicas PDF/SVG copiadas sin alterar originales; Zotero conserva sus enlaces y obtiene retorno al catálogo común. Ambos temas ofrecen guía, ficha y PDF; Antigravity sigue como recurso independiente. Documentadas procedencia y actualización de las copias. scripts/site.py check terminó correctamente: 26 páginas, enlaces y límites de publicación, con ejecución R/Python; avisos de configuración regional de R. La primera ejecución aislada se interrumpió por falta de progreso y se repitió fuera del aislamiento. Edge/Playwright: navegación desde Empezar y preparación, anclas, ausencia de desbordamiento y errores JavaScript a 1366 y 390 px; capturas revisadas. Los primeros intentos de QA se adelantaron al fin del render y usaron un selector que no contemplaba el prefijo ./; corregido el verificador, pasó. PDF de Git y Zotero idénticos a sus fuentes, una página carta (612 × 792); SVG canónico intacto. No se atribuye prueba pedagógica. Se conservan cambios previos P-ME-161/162; no se fusiona ni publica en producción.

2026-11-18 · P-ME-164 · Confirmada la ayuda Git/GitHub solicitada en Preparar tu proyecto: callout después del paso 2, con enlaces a guía y ficha. Existe en la fuente (líneas 55–59) y en el HTML generado (líneas 329–333), preparada en P-ME-163. No se duplica el bloque ni se repite el render sin cambios. Continúa pendiente enviar e integrar la entrega del blog para que aparezca en producción.

2026-11-18 · P-ME-165 · Entrega del acceso público a tutoriales. Confirmado PR #19 ya fusionado en 04d986a; creada miguel/tutoriales-blog desde origin/main actualizado, cuyo árbol coincide con la base de la verificación P-ME-163. Se entrega fuente y salida del blog verificadas, con registro P-ME-163–165. Los registros previos de acceso de participantes P-ME-161/162 permanecen en la copia de trabajo y se excluyen del índice de esta entrega. No se repite el render porque no cambiaron las fuentes desde la comprobación completa correcta de 26 páginas. Sin fusión ni publicación; la producción se verificará después de integrar con autorización.

2026-11-18 · P-ME-168 · Revisión de solo lectura del despliegue continuo de dash-seminario-iie. Netlify confirma repositorio equihuam/Seminario-IIE-3T, producción main, autopublicación activa y despliegue 6afe54b7837eb5619d6a878f publicado desde e2d8d1e. La raíz pública muestra el blog, no la redirección al Tablero; /app/ carga el Tablero, conecta al servicio y muestra la agenda. Panel: base /, package sin definir, comando test -f blog/_site/index.html, publish apps\_pwa-control-clase. El artefacto publicado contiene 82 archivos/19.7 MB y páginas del blog. El netlify.toml raíz prescribe blog/_site y no existe configuración propia en apps/_pwa-control-clase en main; la documentación oficial confirma prioridad del archivo sobre la interfaz. Propuesta: aislar configuración de PWA por package directory con rutas POSIX, preservar configuración del blog y comprobar actualización del paquete generado. No se modificaron ajustes remotos ni código; sin commit, push, despliegue, prueba de instalación/offline o envío de datos. Se preservan registros concurrentes.

2026-11-18 · P-ME-170 · Separación de despliegues preparada en miguel/netlify-pwa desde main e2d8d1e: apps/pwa/netlify.toml genera .netlify/pwa-public desde blog/_site/app; configuración raíz del blog intacta. Netlify dash-seminario-iie guardó package apps/pwa, comando del generador y publish .netlify/pwa-public. Dos pruebas de aislamiento correctas e incorporadas a Actions; paquete real generado (24 archivos, 106437 bytes), presentaciones remotas cotejadas. Primer intento limitado por DNS del aislamiento; repetición autorizada correcta. site.py check correcto: 26 páginas y ejecución R/Python, con avisos regionales de R; descartado únicamente ID aleatorio del render Python. Pendiente entrega por PR, prueba del preview e integración autorizada para corregir producción. No se fusiona main; registros concurrentes preservados fuera del índice.

2026-11-18 · P-ME-170 · Seguimiento del PR #21: primer preview y reintento sin caché completados pero publicaban el blog; logs mostraron selección del TOML raíz. Retirada la declaración base redundante en ambos TOML: preview de PWA corregido. El blog falló por base histórica blog\_site en su panel; corregida a raíz predeterminada y preservados comando/publish del blog. PWA remota: entrada, enlaces canónicos, manifiesto y SW comprobados por HTTP; añadida cabecera explícita application/manifest+json. Actions inicial correcta; nuevo preview en verificación. No se fusionó ni publicó producción; no se comprobó instalación/offline.

2026-11-18 · P-ME-173 · Edición propia preparada en miguel/editar-aportaciones desde main/origin/main 6860e0c (fetch y equivalencia comprobados). Conservados cambios documentales previos P-ME-166–172. Lecturas permite editar asunto, dinámica, fragmento y comentarios propios; historial privado, revisión para evitar sobrescrituras concurrentes, RLS y permisos por columna. Semillas reutilizan recepción inmutable mediante nueva versión, con botón explícito y doble clic. Node/PGlite: 19 pruebas correctas; tras añadir validación de dinámica, las cinco pruebas de Lecturas vuelven a pasar. Python: 18 pruebas correctas. Edge headless con API simulada: doble clic, botón, cancelación, teclado, guardado y reapertura de semilla a 390/1366 px; capturas revisadas sin recortes del formulario. El servidor de prueba no sirvió el logotipo con su MIME correcto, limitación del arnés local. Blog completo reconstruido y comprobado (26 páginas, ejecución R/Python, avisos regionales de R); primer intento aislado detenido por falta de progreso y repetido fuera del aislamiento. No se aplicó migración remota: ausentes configuración y certificado en rutas documentadas. Sin commit, push, PR, fusión ni publicación. Pendiente activación remota y prueba real tras integración.

Cierre local P-ME-173: render final correcto (26 páginas), seis recursos de app idénticos entre fuente y salida, scripts/check_repo.py correcto sobre el índice existente (320 archivos) y control adicional del árbol de trabajo correcto en los 18 archivos modificados/nuevos; sin preparar un commit. IDs de prompts comprobados. Descartado exclusivamente el cambio aleatorio del ID de celda del render Python. Repetida la interacción final en Edge a 390/1366 px tras ajustar espaciado y retorno de foco.


2026-11-18 · P-ME-174 · Migración `202611180001_edicion_aportaciones.sql` aplicada en Supabase, proyecto seminario-iie (owqoinfndqzqwiiiexks), mediante SQL Editor autenticado. Comprobación previa: historial ausente, cero columnas nuevas y cero dinámicas incompatibles. Prueba remota `supabase/verify-editing.sql` correcta: edición propia de propuesta/comentario, revisión concurrente, rechazo de cambios ajenos incluso por coordinación, autoría/metadatos protegidos, validación de dinámica, historial privado con original preservado y denegación anónima. Datos sintéticos revertidos mediante ROLLBACK. Sustituye el pendiente de aplicación remota registrado en P-ME-173. Entrega autorizada por commit/push y PR a main; la fusión queda a Miguel. Verificación de interfaz previa con API simulada; no se acredita todavía uso de esta edición desde la PWA publicada ni instalación/offline.

Lectura posterior P-ME-174: cuatro columnas, dos políticas, dos disparadores, RLS del historial activo, cero miembros sintéticos residuales; UPDATE de question autorizado, UPDATE de owner_id y SELECT de historial denegados a authenticated. La interfaz devolvió 4 / 2 / 2 / true / 0 / true / false / false. Se incluyen únicamente los registros P-ME-173–174 en esta entrega; anotaciones locales anteriores permanecen sin incorporar.

2026-11-18 · P-ME-175 · PR #22 fusionado en main 9627e7d. Producción PWA sirve app/readings nuevos y sw v1-2 (HTTP 200), pero /app/editing.mjs devuelve 404: omisión del módulo en FILES de scripts/prepare_netlify_pilot.py. No se declara correcta la publicación ni se limpian ramas. Corrección preparada en miguel/corregir-paquete-edicion desde 9627e7d: incorporar editing.mjs y prueba de importaciones reales/recursos de caché. Tres pruebas correctas; la nueva reproduce tres fallos al retirar editing.mjs (dos importaciones y caché). Generación real correcta en .local/pwa-fix-175, con contraste remoto de presentaciones. No cambiaron fuentes ni salida del blog: no se repite Quarto. Pendiente integrar corrección mediante PR y comprobar producción. Registros previos conservados.

## P-ME-177 — Inventario previo al reinicio de Lecturas (2026-11-19)

Motivo: separar pruebas y aportaciones antes de iniciar el uso regular. Consulta de solo lectura en producción, con actualización desde la PWA: cuatro fichas, tres comentarios, ningún acuerdo mostrado. Una propuesta y dos comentarios se identifican explícitamente como pruebas; dos propuestas de Octavio son sustantivas y la ficha de Saltelli procede de la carga inicial del piloto. No se justifica clasificar todo como prueba. No se borraron datos, no se inspeccionó historial privado ni se modificaron catálogo o membresías. Resultado y pendientes en PLAN; instrucción literal en prompts/miguel.md. Rama miguel/diagnostico-reinicio-lecturas desde main actualizado 62bf386; cambios documentales previos conservados. Sin cambios de software ni blog, sin render ni pruebas de ejecución.

## Respaldo previo al reinicio — P-ME-178 (2026-11-19)

Miguel confirma que las cuatro fichas y sus comentarios son pruebas y autoriza respaldo y borrado, conservando catálogo y accesos. Respaldo local privado en private/respaldos/lecturas-20261119/lecturas.json, obtenido de consulta SELECT en Supabase: 4 lecturas, 3 comentarios, 0 acuerdos y 0 revisiones históricas. JSON releído y contenido normalizado cotejado con el resultado visible (3899 caracteres, FNV-1a f9f5ccd2). SHA256 del archivo: 2f4068f783b7986d1b54ad8eb2aa01ce6f5de2f23739abdd9444aa63d4f5a96f. Exclusión Git comprobada. Catálogo: 21 registros; membresías: 5; Auth: 5. Preparados SQL de reinicio con cotejo completo y restauración administrativa; no ejecutados. Borrado pendiente de confirmación inmediata exigida por la política de la herramienta para eliminación permanente sin papelera, aunque el usuario ya autorizó el alcance. Sin cambios remotos de datos, sin render ni pruebas de software.

## Reinicio completado — P-ME-179 (2026-11-19)

Confirmación inmediata recibida y borrado ejecutado en Supabase por SQL Editor. Se eliminaron exclusivamente las cuatro lecturas autorizadas y sus tres comentarios, con bloqueo transaccional, cotejo previo de filas completas y control de conservación. Resultado posterior al COMMIT: lecturas 0, comentarios 0, catálogo 21, membresías 5. Las huellas del catálogo y directorio de miembros coincidieron con las previas y Auth conservó 5 cuentas; no se modificaron accesos ni se operó sobre Zotero. PWA conectada verificada tras Actualizar lecturas: ninguna ficha o comentario visible y sin próxima lectura con fecha; revisión visual realizada.

Corrección del respaldo P-ME-178: el primer intento se detuvo antes de borrar porque la representación de texto del navegador había reducido tres espacios iniciales a uno en dos citas. ROLLBACK explícito; consulta posterior confirmó datos intactos. Extracción hexadecimal UTF-8 evitó normalización; diferencias limitadas a esos espacios. Copia fiel guardada como private/respaldos/lecturas-20261119/lecturas-exacto.json (SHA256 62922309bc4b87c4ee3dc4a9e6a500d5ca146d8b21430b31120e64bb942dd087); control normalizado 3903 caracteres/FNV-1a feb089ea. Se conservó la copia inicial para trazabilidad, pero no debe usarse para restauración. SQL de reinicio y restauración corregidos en archivos *-exacto.sql, privados. La restauración no se ejecutó. El reinicio exacto pasó todos sus controles y se confirmó en la PWA. Sin cambios de código, blog o Zotero; sin render, commit, push ni PR. Cambios documentales anteriores preservados.

## Entrega documental del reinicio — P-ME-180 (2026-11-19)

Preparación de commit, push y PR hacia main autorizados. Alcance: registros P-ME-177–180 en BITACORA, PLAN y prompts/miguel.md. Se conservan sin incorporar las anotaciones locales anteriores y las ilustraciones sin seguimiento. El respaldo y los SQL administrativos permanecen bajo private/, excluidos de Git. Sin cambios al blog o software; no procede repetir Quarto para esta entrega documental. La fusión queda a revisión de Miguel.

## Sincronización de Zotero desde Lecturas — P-ME-198 (2026-11-27)

El clic explícito sincroniza la biblioteca del grupo por la API web de Zotero y recarga Lecturas. La función de Supabase comprueba membresía y usa su secreto de Zotero solo en el servidor. La migración aplica cada catálogo completo de forma atómica y rechaza versiones obsoletas. Con fallo de sincronización, el botón informa el problema y vuelve a consultar el último catálogo disponible. La consulta real de Zotero devolvió 24 referencias y confirmó NZKM8GX7. Las 21 pruebas Node/PGlite y la prueba con Edge/Playwright y servidor simulado comprobaron acceso, aplicación atómica y selección con éxito y con fallo. Quedan pendientes el despliegue y la comprobación con sesión real.

Quarto regeneró y verificó 26 páginas con sus enlaces. Se conservaron los cambios generados del Tablero en la entrega y se retiraron diferencias incidentales de fecha, zona horaria e identificadores de ejecución en otras páginas. Deno comprobó el punto de entrada de la función con la dependencia HTML fijada.

## Cierre público de I001–I003 en el Semillero — P-ME-202

Registro del 28 de noviembre de 2026. Por decisión comunicada por Miguel, I001–I003 pasan al historial público como cerradas y atendidas tras su incorporación al curso y las presentaciones. Se conserva cada dirección, autoría y propuesta inicial. Las tres fichas pasan a versión editorial 0.2 con fecha y motivo de cierre. I004–I006 siguen en las secciones de propuestas para discusión. El cierre en el registro de Supabase se comprobó antes de la actualización editorial.

En la rama `miguel/cierre-semillero`, `scripts/site.py check` regeneró y verificó 26 páginas y sus enlaces. Las 19 pruebas Python pasaron con el sitio ya construido. Edge en 320, 390 y 1366 px comprobó el historial, los enlaces y el foco de las tablas, con desplazamiento por teclado en móvil. Las tres fichas exportadas se revisaron visualmente y cada una ocupó una página carta de 612 × 792 pt. Se conservaron únicamente las diferencias del Semillero en la salida generada. Pendientes la integración mediante PR y la comprobación de la publicación en Netlify.

### Retiro de avisos obsoletos — P-ME-203

Registro del 28 de noviembre de 2026. Producción aún mostraba los tres avisos individuales y el aviso colectivo anterior a la integración del PR #30. En la vista previa, las fichas I001–I003 ya carecían de esos avisos. La revisión encontró además una mención provisional a las cuatro fichas en el recuadro de Exploraciones. Se retiró esa mención y se identificaron expresamente los avisos vigentes de I004 y E001. `scripts/site.py check` volvió a verificar las 26 páginas y sus enlaces. La revisión de producción queda pendiente de integrar el PR #30.

## Chequeo diario y prompt previsto del Semillero — P-ME-204 y P-ME-205

Registro del 30 de noviembre de 2026. Se preparó la automatización local «Semillero IIE-3T · Chequeo diario» a las 9:00 h de Xalapa (8:00 h en la PC con zona de Mazatlán). Quedó creada en pausa a petición de Miguel y el acceso dedicado de Supabase no se habilitó. PP-SEM-001 define el lanzamiento manual por Miguel u Octavio con su acceso de coordinación. Se acordó correo a ambos solamente con recuento positivo. El corte UTC del último correo sirve de referencia compartida.

PGlite comprobó el conteo de primeras versiones, las ventanas y el rechazo de credenciales incorrectas sin acceso directo a los registros. PowerShell comprobó con respuestas simuladas el caso sin novedades, el fallo, el caso positivo, la repetición y la confirmación del aviso. El conector Gmail respondió a la consulta de perfil de Miguel. Quedan sin probar la consulta remota del cron, el envío real, la ejecución programada y el acceso desde la sesión de Octavio. No se cambió el blog ni se enviaron correos.

### Ajuste proporcional del chequeo diario (2026-12-06)

Por indicación de Miguel se unifica la primera ventana manual y automática en 24 horas, se admite un corte compartido confirmado al inicializar y se protege el aviso pendiente ante un corte posterior. Se conserva la coordinación humana y el correo como referencia, sin nuevas tablas ni cambios de permisos. Se amplían las aserciones de inicialización y repetición. La ejecución de PGlite y PowerShell del parche queda pendiente de comprobación en un entorno con sus dependencias. No se activa Supabase ni la tarea, no se envían correos y no se fusiona el PR.

## Recuperación de antecedentes de canicas — P-ME-181 (2026-11-19)

Por encargo de Miguel, localizado Ejercicio canicas en Dropbox y recuperados íntegramente sus 17 archivos en ejercicios/tres-bolsas/originales. Creado catálogo ejercicios/ y guía de procedencia, inventario y límites de lectura. Verificación mediante Python del entorno .venv: 17 tamaños y 17 huellas Dropbox coincidentes; SHA256 individuales en manifiesto. Detectado ecosistemas2.xlsx como CSV conservado sin cambios. Lectura del texto de cinco diapositivas, CSV y cabecera de una red; sin revisión visual, ejecución Netica o recálculo. Originales excluidos de Git; sin cambios al blog, render ni publicación. Rama miguel/ejercicio-canicas desde origin/main actualizado 46ab84a; cambios documentales e ilustraciones anteriores preservados. Pendiente adaptación docente; no se inventaron composiciones ni se eligió red canónica.

Verificación de cierre P-ME-181: git diff --check sin errores; exclusión de originales comprobada; política de scripts/check_repo.py aplicada directamente a los cuatro nuevos archivos documentales sin incidencias. Comprobación del índice existente correcta (324 archivos); los nuevos documentos todavía no están en el índice. Sin commit, push ni PR.

## Valoración de la analogía de canicas — P-ME-182 (2026-11-19)

Revisión conceptual y didáctica propia en la conversación. Consultados README, PLAN, criterios de calidad, FUENTES-Y-DECISIONES y guía del antecedente recuperado. Propuesta: referencia contextual explícita, separar estado verdadero de muestreo y distinguir índice composicional derivado de factor latente generativo. Secuencia candidata de contexto común a referencias distintas; inferencia multinomial–Dirichlet propuesta para R, sin implementar ni probar. Consulta directa del manuscrito no disponible en ../iie-teoria/iie-teoria.qmd; acceso web al render también fallido. El contraste con §§3–5 y 21 se apoya en el mapa de evidencia del proyecto (versión allí registrada 2e3d377), no en una nueva lectura del manuscrito. Se conservan originales, SVG y blog. La propuesta no se registra como acuerdo científico docente.

## Ubicación confirmada del manuscrito — P-ME-183 (2026-11-19)

Miguel indica C:/Users/equih/0 Versiones/iie-teoria y autoriza lectura de su contenido asociado. Comprobados HTML _manuscript/iie-teoria-preview.html (título Modelo de tres capas para la integridad ecosistémica) y fuente iie-teoria.qmd. SHA256 de la fuente: 6CEE34177FB38EB66B20610FA606D84DB9FB36E0426E6CBE8D3582932790B502, idéntico al registro de FUENTES-Y-DECISIONES. Localizadas §5.2 y §21; sin nueva lectura integral ni comprobación de equivalencia completa HTML/fuente. Consulta de HEAD denegada por el entorno; no se atribuye un commit actual. Resuelta la ubicación faltante en P-ME-182. Sin modificaciones ni ejecución en el repositorio fuente.

## Variante bicolor propuesta — P-ME-184 (2026-11-19)

Miguel propone construir bolsas equicolorimétricas de dos colores mediante asignación contextual y alterar después sus proporciones, antes de estimar. Valoración propia favorable: contexto selecciona colores admisibles y referencia 1:1; presión/proceso de alteración modifica composición, condición describe estado resultante y muestreo produce detección. Lectura directa de iie-teoria.qmd §§5.1–5.2 y 21.2 (fuente en C:/Users/equih/0 Versiones/iie-teoria; huella comprobada en P-ME-183). §5.2 advierte que inferir condición no se reduce mecánicamente a distancia: se matiza la propuesta P-ME-182 y se recomienda modelo generativo explícito con magnitud y dirección de alteración separadas. Pendientes: fijar cantidades, niveles, mecanismo, réplica/cruce contexto-condición y escala didáctica. Sin implementación R, pruebas ni modificaciones a la fuente externa.

## Guía y modelo ejecutable de bolsas — P-ME-185 (2026-11-19)

Implementada la variante autorizada en ejercicios/tres-bolsas/: guía conceptual/práctica, recetas sintéticas, módulo R reutilizable, ejecutor y pruebas. El índice es la condición definida por la mecánica del juego, con dirección separada; no se atribuye al IIE operativo ni se afirma entrenamiento de TAN. Se incorporó literalmente el reporte de Miguel sobre uso exitoso previo del PPTX con fin inductivo, distinguiéndolo del propósito actual. Los 17 originales, incluido PPTX, conservan sus SHA256.

Verificación: R 4.6.0 en Windows, Rscript --vanilla; 12 comprobaciones correctas, corrida completa y repetición, siete CSV idénticos byte por byte (1800 extracciones, 36 comparaciones, 216 marginales, 396 estados conjuntos, 72 resúmenes de sensibilidad). Llamada con source en sesión limpia también concluyó y reprodujo los siete CSV. Rechazo de salida existente comprobado sin sobrescritura. PNG final inspeccionado tras corregir recorte inicial de etiquetas; SHA256 y comandos en VERIFICACION.md. Conservado caso C2_R2 a n=60 cuyo intervalo no contiene Z real; sin selección de semilla para ocultarlo. Encabezados, enlaces, exclusiones Git y política por archivo correctos; git diff --check sin errores. No se renderizó el blog porque no cambió.

Límite observado: avisos de locale C.UTF-8 en arranque; R usó C y completó la ejecución limpia. Un intento adicional cargando el perfil del proyecto no terminó y se interrumpió; causa no determinada, sin modificar renv/Rprofile/RStudio. No se acredita arranque del IDE ni prueba con participantes. Archivos y cambios anteriores preservados en miguel/ejercicio-canicas; sin commit, push, PR ni integración.

## PPTX de mecánica bicolor — P-ME-186 (2026-11-19)

Creado borrador local de 12 diapositivas y notas, formas editables de canicas, tres tablas nativas y gráfico vectorial de incertidumbre basado en C2_R2. Se conserva el resultado desfavorable n=60 y se distinguen capas, presión y composición. PPTX histórico no modificado. Revisadas visualmente las 12 diapositivas; recibo de paquete y geometría sin hallazgos e importación comprobada. SHA256 final 14d9baf9f93abd68850257a9611194c4c4b0f926a00a70311109eb2a46eb6669; 71573 bytes. Generador en presentaciones/crear-bolsas-bicolores.mjs y evidencia/incidencias en presentaciones/bolsas-bicolores.md. Fue necesario resolver variable de runtime y elevar la escritura final por enlace denegado; proceso final reportó código 1 pese a generar archivo y recibo, verificados independientemente. No se acredita prueba en PowerPoint nativo o con participantes. Fuera del blog, sin commit/push/PR.

## Entrega del ejercicio para Octavio — P-ME-187 (2026-11-19)

Autorizados commit y push del ejercicio y PR abierto hasta resolverlo con Octavio. Preparada guía TRABAJO-COMPARTIDO con rama explícita, actualización ff-only, ejecución R y límites de lo incluido en Git. PPTX original y borrador excluidos; se comparte generador. Se conservan sin integrar registros previos ajenos e ilustraciones concurrentes. Correo previsto como borrador local, sin envío. Main remoto coincide con base 46ab84a y no había PR abierto para esta rama al iniciar. La entrega se deja en borrador, sin fusión ni publicación; identificadores de entrega se informarán al finalizar.

## Cierre de entrega y correo — P-ME-187–188 (2026-11-19)

Commit 8e8834e subido a origin/miguel/ejercicio-canicas; PR #25 abierto en borrador hacia main: https://github.com/equihuam/Seminario-IIE-3T/pull/25. Permanece sin fusionar para resolver la dinámica con Octavio. Índice de 338 archivos comprobado sin incidencias, también por el hook. Se excluyeron los registros anteriores ajenos y las ilustraciones locales.

P-ME-188 autoriza adjuntar materiales fuera de Git. Correo enviado a Octavio con instrucciones de rama y ejecución, enlace al PR y ZIP de 6263881 bytes: PPTX nuevo, 17 antecedentes y nueve archivos de la corrida verificada, más manifiesto y LEEME. Contenido y huellas comprobados antes del envío; Gmail devuelve SENT y lectura posterior confirma destinatario, asunto, nombre y tamaño del adjunto. SHA256 del ZIP: ae495cf498b13d37011d54162e2d1a2338d52d73f934fc44d2e51de04dcf708d. Paquete conservado en private/correos, fuera de Git. No se acredita recepción o lectura por Octavio. Sin fusión, auto-merge ni publicación.

## Consulta sobre índice probabilístico — P-ME-189 (2026-11-19)

Revisión propia de iie-teoria.qmd §§21.9–21.10 en la ruta autorizada y del modelo R actual. La propuesta encaja con definir un evento de integridad y reportar su probabilidad posterior, distinguiéndola del grado Z y su media. En el juego discreto, evento inicial candidato K=N/2 equivale a Z=1; prob_equilibrio ya calcula su probabilidad. Una región tolerante requeriría acuerdo previo, sin elegirla según resultados. Se propone protagonismo didáctico de esa consulta conservando toda la posterior y Z; no se modificaron código, guía, PPTX ni PR, al tratarse de una valoración conceptual. Caso consultado C1_R1, n=12, x=6: media Z≈0.8458 y probabilidad de equilibrio≈0.4535, evidencia de que no son intercambiables. La probabilidad depende de referencia, modelo y previa; no es porcentaje de integridad ni intensidad de alteración.


## Probabilidad de integridad incorporada — P-ME-190 (2026-11-19)

La petición convierte la consulta de integridad en resultado principal y conserva grado de condición. Actualizados guía, código/pruebas R, instrucciones compartidas y generador/PPTX v0.2 de 14 diapositivas. Evento exacto contextual 5:5 fijado antes de observar; previa y muestras sin cambios. Quince comprobaciones correctas, ocho CSV idénticos entre corridas y 36 comparaciones previas conservadas. Revisión visual de las 14 diapositivas y gráfico principal; paquete/geometría e importación comprobados, con incidencia de código final 1 documentada y ZIP/huella verificados aparte. Revisión conceptual propia, no independiente; pendiente discusión con Octavio y validación pedagógica. Entrega en el mismo PR #25, abierto en borrador sin fusión. Originales, resultados, PPTX y modificaciones ajenas quedan fuera del commit; fuente de presentación versionada. No se envía correo nuevo.

## Envío del PPTX v2 a Octavio — P-ME-191 (2026-11-19)

Por instrucción expresa de Miguel se envió el PPTX actualizado como respuesta al correo anterior. Mensaje breve: probabilidad posterior del evento 5:5 como resultado principal, grado Z y su incertidumbre conservados; rama miguel/ejercicio-canicas, no main; PR #25 abierto en borrador y sin fusión. Gmail confirmó SENT y la lectura posterior de Enviados verificó destinatario Octavio y adjunto Dinamica-bolsas-bicolores-v2.pptx de 81535 bytes. Huella local cotejada antes del envío: bfe150d8eddeca1df962ec8cc04ea529b8fa56a4a037482f7f11928cdc9eb48b. No se acredita recepción o lectura. Registro local de este envío, sin nuevo commit ni modificación del PR.


## Versionado del registro de envío — P-ME-192 (2026-11-19)

Miguel autoriza commit y push del registro P-ME-191 y de esta instrucción en miguel/ejercicio-canicas, PR #25. Se seleccionan únicamente las nuevas entradas de BITACORA.md y prompts/miguel.md; se conservan fuera del índice los cambios ajenos de esos archivos, PLAN.md e ilustraciones locales. PR abierto y en borrador hasta revisión con Octavio, sin fusionar. Cambio exclusivo de trazabilidad: no modifica código, materiales ni blog; no se repiten las pruebas R o el render. La comprobación del índice se ejecuta mediante el hook del commit.

## Checklist de revisión con Octavio — P-ME-193 (2026-11-19)

Preparado ejercicios/tres-bolsas/REVISION-OCTAVIO.html autocontenido y enlazado desde README: seis puntos de revisión, casillas, notas de acuerdos, descarga de copia anotada e impresión carta. Prioriza definición del evento íntegra y distinción respecto al grado Z; conserva supuestos, tres capas, comprobación práctica y acuerdo de cierre. Edge/Playwright local: seis casillas, guardado y reapertura con marcas/notas conservadas, sin errores JavaScript ni desbordamiento a 390 px; capturas de escritorio y móvil revisadas. Primera ejecución de QA falló por ruta ESM de Windows; corregida a file URL, la ejecución completa pasó. Original entregado sin casillas marcadas ni notas de prueba. Cambio fuera del blog, sin alterar análisis R ni PPTX; no se repiten render Quarto ni pruebas numéricas. PR #25 permanece abierto en borrador, sin fusión; cambios ajenos excluidos.

## Envío del checklist HTML a Octavio — P-ME-194 (2026-11-19)

Enviado por instrucción expresa de Miguel, como respuesta en el mismo hilo, REVISION-OCTAVIO.html autocontenido. El correo explica descargar y abrir en navegador, marcar puntos, registrar acuerdos y descargar una copia anotada antes de cerrar; invita a compartirla para revisión conjunta. Recuerda rama miguel/ejercicio-canicas, no main, y PR #25 abierto en borrador sin fusión. Gmail confirmó SENT; lectura posterior de Enviados verificó destinatario Octavio y adjunto HTML de 8558 bytes. Archivo cotejado con la versión Git antes de enviarlo; SHA256 16688c2f130c79b3c5a7a1f7452684160e8542d63d87ad1ac767d76dd8bef1eb. No se acredita recepción ni lectura. Registro local, sin nuevo commit, push o modificación del PR.


## Versionado del envío del checklist — P-ME-195 (2026-11-19)

Miguel autoriza commit y push del registro P-ME-194 y de esta instrucción en la misma rama miguel/ejercicio-canicas. Se seleccionan únicamente las entradas nuevas de BITACORA.md y prompts/miguel.md, preservando los cambios ajenos y las ilustraciones locales fuera del índice. PR #25 abierto en borrador y sin fusionar hasta revisión con Octavio. Cambio exclusivo de trazabilidad; no modifica código, materiales ni blog, por lo que no se repiten pruebas R o render. La comprobación del índice se ejecuta mediante el hook del commit.


## B120 — Introducción a Bayes recibida y contrastada con el ejercicio bicolor

Fecha de registro: 2026-11-27. Prompt: P-OE-003. Propuesta de Octavio elaborada con ChatGPT en O_Seminario_integridad, pendiente de discusión con Miguel. En octavio/introduccion-bayes (base 4b2381b), ZIP inspeccionado por rutas, tipos y CRC; cuatro archivos incorporados sin sobrescritura en ejercicios/tres-bolsas/introduccion-bayes/. README, propuesta y HTML preservados byte a byte; VERIFICACION.md ampliado con procedencia, huellas, resultados y observaciones propias de didacta/revisor, sin revisión independiente. No se ejecutaron instrucciones del adjunto fuera del encargo.

Verificación: R 4.3.0 instalado fuera de PATH, sin modificar renv ni instalar herramientas; 15 pruebas originales correctas y corrida nueva completa. Referencia directa de R/modelo.R comparada con HTML en 1.526 casos bajo ambas previas: masas K/Z, probabilidad de integridad, media, intervalos y masa efectiva, tolerancia 1e-10 y máximo error 1.0103029524088925e-14. Dos secuencias de 200 observaciones idénticas a la corrida R; resultados de las diapositivas físicas 9/10 cotejados con el generador v2, sin abrir el PPTX binario. Edge Windows abrió el archivo real por file:// offline, sin solicitudes externas ni errores JavaScript; interacción y capturas a 1440/390/320 px. Desbordamiento de modalidad 4 a 320 px documentado. Evidencias en .local/qa-introduccion-bayes/, fuera de Git. Advertencias de locale R conservadas.

Pendientes: corregir presentación móvil antes de compartir; explicitar transición binaria/once hipótesis y convención de colores; cotejar referencia de Pearl/Mackenzie, probar tiempos y comprensión con participantes; mejorar explicación de intervalos, validación de entradas, accesibilidad y exportación de sesiones aleatorias. No se cambian definiciones, previas ni recetas. R 4.3.0 difiere del 4.6.0 de Miguel; no se declara reproducción del entorno bloqueado ni validación pedagógica/ecológica. Materiales originales de Miguel y blog intactos; sin commit, push, PR ni fusión. Detalle y límites en ejercicios/tres-bolsas/introduccion-bayes/VERIFICACION.md.


## B121 — Introducción a Bayes v0.3: notación común, intervalos y sesiones reconstruibles

Fecha de registro: 2026-11-27. Prompt literal P-OE-004. Propuesta de Octavio discutida con ChatGPT; implementación/revisión propia de Codex, sin revisión independiente. Trabajo en octavio/introduccion-bayes; cambios v0.2 y evidencias anteriores conservados. README, propuesta, simulador y verificación actualizados a v0.3. Se cotejan convenciones de GUIA.md, modelo R y generador PPTX de Miguel en 4b2381b: A integridad, B observar azul, K/x cuentan primer color. Tabla de notación, glosario, transición dos/once, ejemplo hipotético de media .72 y probabilidad contenida diferenciada de cobertura y de P(A). Referencia bibliográfica general cotejada en editorial/coautor; páginas, tabla y ecuación pendientes de consulta del capítulo.

HTML autónomo: adaptación a 320 px, tablas accesibles, cuantiles/probabilidad contenida, validación visible sin recorte silencioso, exportación/importación con reconstrucción de trayectoria y resultados recalculados. La verdad oculta no se exporta; una sesión importada sin ella no puede continuar muestreando ni revelar. Resultados y límites en ejercicios/tres-bolsas/introduccion-bayes/VERIFICACION.md; scripts, capturas y sesiones de prueba en .local/qa-introduccion-bayes-v03/, excluidos.

Verificaciones repetidas: 15 pruebas R correctas y 1.526 casos bajo ambas previas (máximo error 1.0103029524088925e-14, tolerancia 1e-10). Corrida R nueva: secuencias de 200 datos por caso iguales a las archivadas; resultados de diapositivas físicas 9/10 conservados, cotejados con generador, sin abrir el PPTX binario. Pruebas nuevas: 800 actualizaciones secuenciales (máximo error 9.325873406851315e-15), cinco pasos binarios, ejemplo .72, 17 reconstrucciones de sesión y descarga/importación real sin verdad prematura. Rechazos de entradas/archivos inválidos y recálculo de resultados manipulados comprobados. Edge Windows offline por file://: sin errores JavaScript ni solicitudes externas; cuatro modalidades sin desbordamiento a 320/390/1440 px; controles etiquetados y Tab/Enter comprobados. Incidencias iniciales del montaje de prueba corregidas y registradas, sin cambiar modelo ni datos.

Límites: R 4.3.0 no reproduce el entorno 4.6.0 de Miguel; advertencias regionales conservadas. Accesibilidad básica, no certificación; eficacia pedagógica, tiempos, referencia bibliográfica precisa y articulación guía/PPTX/HTML pendientes de revisión humana. Sin cambios a originales de Miguel, modelo R, recetas, previas, blog o renv; sin instalaciones, commit, push, PR ni fusiones. PR #25 intacto. Recomendaciones no equivalen a acuerdos docentes.


## B122 — Guion Word y presentación de apertura docente de Bayes

Fecha de registro: 2026-11-27. Prompt P-OE-005. Octavio proporciona primera versión de Introduccion_Bayes.pptx y Guia_docente_Bayes.docx para un bloque candidato de 30 minutos previo a las bolsas bicolores. Sesión no impartida; sin eficacia pedagógica acreditada. Revisión propia de contenido, no independiente. Copias íntegras en ejercicios/tres-bolsas/introduccion-bayes/materiales-docentes/ con SHA256 cotejado; Word como guion único, PPTX de 14 láminas sin notas de exposición. README/propuesta actualizados para distinguir la apertura de 30 minutos, la secuencia amplia de 53 y la continuación con Miguel, sin sumarlas automáticamente.

Política revisada: DOCX de 43536 bytes compatible; PPTX de 36151 bytes excluido por .gitignore y rechazado por check_repo para índice fuera de la excepción de blog/presentaciones. Se conserva solo local y excluido, con advertencia de que no viaja con Git; no se fuerza su inclusión ni se altera la política/blog. Compartir por separado o acordar excepción futura. Procedencia y huellas en VERIFICACION.md.

Verificación: CRC/OOXML correctos, sin relaciones externas. Consistentes los conteos de cafetería, Bayes 5/6, secuencia binaria y sensibilidad de previas .1/.5/.9. Renderizador DOCX empaquetado falló por falta de LibreOffice; alternativa nativa de Word/PowerPoint en solo lectura y sin macros exportó 16 páginas y 14 PNG. Contactos de todas las páginas/láminas inspeccionados, sin recortes evidentes; no auditoría completa al 100% ni ensayo con proyector. Evidencias excluidas en .local/qa-materiales-docentes-bayes/. Cotejo parcial nuevo: figura 3.2, página inglesa 98, en PDF de erratas del sitio de Pearl; tabla/ecuación y traducción española no cotejadas íntegramente. Matiz histórico de Hume 1739/1748 y límites documentados, sin modificar binarios.

Pendientes: decidir continuación inmediata/otra sesión, afinar formulación probabilística del cierre del PPTX, ensayar tiempos y comprensión, y acordar destino versionable del PPTX si se desea compartir mediante Git. Word permanece guion de referencia y no se duplica en notas. Simulador v0.3, originales de Miguel, R y blog intactos; sin instalaciones, commit, push, PR ni fusión.


## B123 — Ajustes y entrega de la introducción a Bayes para revisión conjunta

Fecha de registro: 2026-11-27. Prompt P-OE-006. Octavio acepta recomendaciones y autoriza commit, push con seguimiento de octavio/introduccion-bayes y PR en borrador hacia miguel/ejercicio-canicas, sin fusiones ni cambios al PR #25/main. Fetch confirma la base remota de Miguel sin novedades en 4b2381b. Propuesta todavía no impartida ni aprobada como acuerdo académico.

Word: dos transiciones ajustadas a «siguiente etapa del ejercicio» y posibilidad de mismo día/encuentros diferentes. PPTX local: cierre probabilístico solicitado, 24 pt y cuadro de 118 pt; texto nativo de 86.4 pt, PNG inspeccionado sin recortes. Word mantiene 16 páginas, página modificada revisada. Solo se editan las partes OOXML de contenido indicadas en VERIFICACION; originales de Dropbox preservados. Huellas actuales: DOCX d5559259904a815e26cce1802c55d72889351674c5b81bc6dcece6c0120431d2; PPTX f1271c8d94501401048a67a563965c12673433e2864d2f456e131f319bd4d065. El PPTX se compartirá por separado; sigue excluido de Git. Simulador v0.3 intacto y resultados de su verificación conservados.

Se prepara entrega de siete archivos: cuatro de la ampliación, guion DOCX y dos registros. Verificar el índice real antes del commit; no incluir evidencias, PPTX ni temporales. README/propuesta actualizados; verificación, procedencia, limitaciones y discusión pendiente en ejercicios/tres-bolsas/introduccion-bayes/VERIFICACION.md. R 4.3.0 difiere del entorno de Miguel, falta ensayo con participantes y cotejo bibliográfico completo. No se renderiza el blog, que no cambió. La entrega para revisión no autoriza fusión ni declara eficacia docente.


## Introducción a Bayes con la aportación de Octavio — P-ME-196 (2026-11-28)

Resguardado el PPTX original de Drive y cotejados tamaño, SHA256 e integridad ZIP de la copia. Leído el texto de las 14 diapositivas. Incorporada a la guía de la dinámica bicolor una actividad candidata: condicionamiento con té y galletas, actualización con una canica y sensibilidad a la previa. Revisión conceptual propia de los supuestos de billar y de las dos composiciones. Verificados en Python 3 con fracciones exactas los conteos, posteriores, porcentajes y enlaces de la guía. Pendientes el acuerdo docente sobre el uso y la prueba con participantes. Trabajo local en la rama del ejercicio, fuera del blog.


## Puente entre las diapositivas 8–11 — P-ME-197 (2026-11-28)

Añadido a la guía un texto candidato para la diapositiva 11. Conecta el denominador de té y galletas con la probabilidad total de observar azul y deriva ambas rutas desde la selección y composición de las bolsas. El texto propone rotular los colores en la diapositiva 10. El PPTX original queda como fuente.


## Introducción a Bayes v2 — P-ME-220 (2026-11-28)

Preparado output/Introduccion_Bayes-v2.pptx. La diapositiva 10 rotula la composición por color; la 11 explica ambas rutas para observar azul y las vincula con el denominador del ejemplo de galletas. Verificados ZIP, XML, límites de las cajas de texto y que solo cambiaron las diapositivas 10 y 11. Huella de la versión v2: d4ba259eb48eaec7d782f5cd263fd89ca55e0f2211504ff51501c9ab5ae96f59. Fuente íntegra cotejada con su huella. Revisión visual pendiente por falta de renderizador PowerPoint en el entorno. Versión local de trabajo fuera del blog.


## Introducción a Bayes v3 — P-ME-221 (2026-11-28)

Preparado output/Introduccion_Bayes-v3.pptx. La diapositiva 12 pasa de la comparación de previas a la generalización del ejemplo: más composiciones posibles, muestra con reposición y probabilidad posterior de la composición de referencia. Enlaza con la dinámica en R. Verificados ZIP, cajas dentro de la diapositiva, huella de v2 y que solo cambió la diapositiva 12 respecto a v2. SHA256 de v3: ad170bda1018575558019b365f333d7cadcb89d48daeb60389edf0dd30c4af66. Revisión visual en PowerPoint pendiente.


## Entrega de Introducción a Bayes — P-ME-200 (2026-11-28)

Google Drive confirmó las versiones [v2](https://drive.google.com/file/d/1Gou7wkxCidcCkd0yfscMMAR9wE8fnnCI/view) y [v3](https://drive.google.com/file/d/1KAmz133-F4iLJoarh5hEkEY9ryadWE8A/view) en «Seminario IIE-3T — Materiales de clase», con 35 336 y 35 448 bytes respectivamente. La entrega documental parte de d5309f3 e incorpora el material de Octavio ya integrado mediante PR #29. Se mantiene el PR #25 en borrador. La comprobación editorial intentada con scripts/site.py check se detuvo por ausencia de Quarto. Esta entrega no modifica el blog.

## B130 — Entrega de los ajustes de Bayes al PR #25

Registro del 7 de diciembre de 2026, P-ME-206–207. La entrega documenta el paso de dos bolsas a once composiciones y enlaza la actividad de 15 minutos con el guion docente, el simulador y la presentación v3. Se seleccionan únicamente la documentación de Bayes y su trazabilidad. Los registros ajenos y las ilustraciones locales quedan fuera del commit. En Windows, `Rscript --vanilla ejercicios/tres-bolsas/tests/test-modelo.R` pasó las 15 comprobaciones en R 4.6.0. El PR continúa en borrador para revisión conjunta.

## B131 — Monty Hall como desafío de apertura

Registro del 7 de diciembre de 2026, P-ME-208. La v4 aportada por Miguel y Octavio sitúa el desafío en la diapositiva 2 y lo menciona en la 14, durante la pausa sobre aprendizaje con evidencia. Se comprobó el orden leyendo el PPTX, se verificó la integridad ZIP y se cotejó la huella de la copia con el adjunto.

Propuesta asistida por IA para discusión docente. La diapositiva 2 presenta tres puertas y la regla del presentador, que conoce la ubicación del auto, revela siempre una cabra tras otra puerta y ofrece cambiar. Con la puerta 3 abierta, el grupo elige entre mantener la puerta 1 y cambiar a la 2. Una ilustración de concurso muestra la cabra y las dos puertas cerradas con igual iluminación. La pregunta de la diapositiva 14 puede recuperar qué información aportó la acción del presentador. La propuesta se entrega como texto e idea visual para la diapositiva.

## B132 — Monty Hall y folios corregidos en la v5

Registro del 7 de diciembre de 2026, P-ME-209. Miguel aprueba la dinámica de B131. La v5 incorpora el desafío ilustrado y una pausa de 15 segundos en las notas de la diapositiva 2. La diapositiva 14 retoma qué se aprendió al abrir la puerta. El enlace al video que aportaron los docentes se conserva en las notas de la 14. Se ajustan los folios 01–19 al orden físico y la referencia interna de la diapositiva 16 a las diapositivas 10 y 13.

Preparada `output/Introduccion_Bayes-v5.pptx` a partir de la v4 íntegra. Validaciones de paquete, geometría e importación correctas. Las 19 diapositivas de ambas versiones se renderizaron con Artifact Tool. Se inspeccionaron en detalle las diapositivas 2 y 14 y se cotejaron los 19 folios. La v5 tiene SHA256 `e4a9ca6a5321a33c7e8a680dab0844c916a2922695945d215e84df279de31c58`. La ilustración se generó con ImageGen y queda incrustada en la presentación. Criterios, prompt de imagen y evidencias locales en `.local/bayes-v5/`. La comprobación visual corresponde al render de Artifact Tool.

## B133 — Entrega documental de Monty Hall al PR #25

Registro del 7 de diciembre de 2026, P-ME-210. La entrega comprende la procedencia de la v4 y el registro de la v5 descrito en B132. El PPTX de trabajo está excluido de Git. Se conserva el PR #25 en borrador y se mantienen fuera del commit las ilustraciones y los registros locales de otros encargos. Los cambios son documentales y se aplican fuera del blog.

## B134 — La explicación de Bayes usa la notación de té y galletas

Registro del 7 de diciembre de 2026, P-ME-211. La v5 ajustada por Miguel se identificó por sus 18 diapositivas, el enlace a Monty Hall en la 12 y las dos imágenes de la 13. Se usó `output/Introduccion_Bayes-v5.pptx` (SHA256 `bc04bb1ff55977c0daa879ff556cc4f9ebb2ad9685703ab80b1e2a06bd0eaeed`). El archivo enlazado en el encargo corresponde a otra presentación del seminario.

Se construyó la diapositiva 13 con texto editable y la tipografía, paleta y pie de la presentación. Los términos de Bayes conservan T para pedir té y G para pedir galletas, con sus valores derivados del ejemplo ficticio. El cotejo de fracciones exactas confirmó 4/5. La v6 pasó las comprobaciones de paquete, geometría e importación. Se renderizaron 18 diapositivas y se verificaron 17 imágenes idénticas a la v5 fuera de la diapositiva editada. Solo difieren dos partes internas del paquete, ambas de la 13. Se comprobó la conservación del enlace de la 12. La v6 tiene SHA256 `2d3cb7384bcab1444bfe6e6511f45c9611354a9f5d7f21e8353ee3a987a99d37`. Evidencia local en `.local/bayes-v6/`. La validación visual se realizó con Artifact Tool.

## B135 — Fracción central con indicadores en la diapositiva 13

Registro del 7 de diciembre de 2026, P-ME-212. En la v7 se recupera la composición de la v5 con una fracción central como grupo editable. Cuatro indicadores vinculan cada término con su explicación y se usan T y G, la tipografía y la paleta del material. Se tomó como base la v6 local vigente, SHA256 `62c462134a74b662901ed5bb8ad03460b76935211674483770ba05b907a1addd`, que ya incluía ajustes posteriores a B134.

Verificadas la estructura, geometría, edición de los elementos de la ecuación e importación. Se renderizaron las 18 diapositivas de ambas versiones con Artifact Tool. La comparación confirmó identidad visual de las otras 17 e identidad de todas las partes del paquete salvo la diapositiva 13. Archivo local `output/Introduccion_Bayes-v7.pptx`, SHA256 `d1e51e2b22221596b20f111b394af5df9ea306742059e3825aa6a59d08096fa8`. Evidencia local en `.local/bayes-v7/`.

## B136 — Revisión de la v6 definitiva de Introducción a Bayes

Registro del 7 de diciembre de 2026, P-ME-213. La versión designada por Miguel es `output/Introduccion_Bayes-v6.pptx`, SHA256 `d4b1719dd4ce9c43212ba9ccb1bfd063a5ae3b9e25dec59127feff4c1a92a9d3`. Se revisaron el texto visible, las notas y los folios en OOXML. Se renderizaron las 18 diapositivas con Artifact Tool y se inspeccionaron en detalle las láminas 2, 5, 12, 13 y 16. La comprobación del paquete pasó. Se cotejaron la presencia del enlace en la diapositiva 12, los 18 folios y los resultados de los ejemplos, (4/5) y (5/6).

Hallazgos pendientes. Lámina 2: la acción de abrir la puerta aparece sin el protocolo del presentador. Puede mantenerse como reto abierto y explicitar la regla al retomarlo en la 12, según la discusión matemática de [Gill](https://pub.math.leidenuniv.nl/~gillrd/essential_MHP.html). Lámina 5: usar «Longitud conocida: 12 pies» y «Longitud desconocida», pues a priori y a posteriori se refieren al momento de incorporar evidencia. Láminas 9, 12 y 16: «Coocurrencia: el mismo acontecimiento», «Aprender es actualizar» y «De una canica a una muestra de canicas». Lámina 16: puntuar la instrucción sobre las bolsas. En las notas de las láminas 2, 7, 10 y 12, revisar las remisiones según la secuencia física actual: retorno en la 12, actividad de los doce clientes en la 6 y derivación de Bayes en la 11. Se conserva íntegro el PPTX. La condición para el commit no se cumple y el PR #25 permanece en borrador.

## B137 — Referencias de notas e idioma de la v6

Registro del 7 de diciembre de 2026, P-ME-214. En la v6 vigente de Miguel se corrigieron cinco remisiones internas en las notas de las láminas 2, 7, 10 y 12. Las citas que remiten a versiones anteriores se conservaron. Se verificó el atributo `es-MX` en los 363 fragmentos de texto editables del contenido y de las notas, así como en las propiedades de párrafo y estilos predeterminados. Se cerraron dos frases de cuerpo en las láminas 16 y 17. Los títulos y subtítulos aislados se mantuvieron sin punto final, de acuerdo con el [Libro de estilo de la Justicia](https://www.rae.es/libro-estilo-justicia/signos-de-puntuaci%C3%B3n/el-punto/casos-en-los-que-no-se-escribe-punto).

Se comprobó la integridad ZIP, la preservación de las relaciones del paquete y el render de las 18 láminas antes y después. La comparación mostró los dos puntos añadidos y una diferencia de dos píxeles en la lámina 6 sin cambio textual. Actualización en `output/Introduccion_Bayes-v6.pptx`, SHA256 `0d72a3c7f3e28089291a7e4f5f632efc6ff40de51ea65093edbc7186a53c00a8`. Copia íntegra previa en `.local/bayes-v6-idioma/Introduccion_Bayes-v6-antes.pptx`. Trabajo local pendiente de cierre docente.

## B138 — Nueva revisión de la v6 y condición de entrega

Registro del 7 de diciembre de 2026, P-ME-215. V6 revisada en OOXML con SHA256 `2b8d330b596edfffeedc6d465e21d4fea143796a902a0faa645c24bfc09d7643`. La comparación con B137 detectó un cambio de texto en la lámina 4: «aun desconocida» requiere «aún desconocida», con sentido de «todavía». Siguen pendientes «Coocurrencia: el mismo acontecimiento» en la 9, «sabe dónde está el auto» en la 12 y «De una canica a una muestra de canicas» en la 16. La 12 indica que el presentador conoce la ubicación del auto y evita mostrarlo. Una eventual resolución con probabilidades requiere declarar la regla de apertura y de oferta de cambio.

Se verificaron la integridad ZIP, los 18 folios, las remisiones de las notas corregidas en B137, la presencia del vínculo de Monty Hall en la 12, la marca `es-MX` de los tramos de texto y los cálculos exactos de 4/5 y 5/6. Las etiquetas problemáticas de la 5 y la coma de «Aprender es» ya fueron corregidas. La condición para el commit sigue pendiente. El PR #25 permanece en borrador en `c0753f5`.

## B139 — Revisión final de la v6 y entrega documental

Registro del 7 de diciembre de 2026, P-ME-216. Verificadas las cuatro correcciones de Miguel en las láminas 4, 9, 12 y 16. Monty Hall se conserva como pregunta de reflexión. La v6 conserva la ecuación de Bayes en la lámina 13, los 18 folios, el enlace en la 12 y las remisiones internas corregidas. Se comprobaron la marca `es-MX` en los tramos de texto y los resultados de 4/5 y 5/6. Pasó la comprobación de integridad del paquete. Se renderizaron las 18 láminas y se inspeccionaron las cuatro corregidas.

Versión definitiva local: `output/Introduccion_Bayes-v6.pptx`, SHA256 `4c3629f8d6ed6856d73263427981f57f8fdc77a785999708e3f5d63bbb0da3fb`. Se entrega el registro a GitHub en el PR #25, en borrador. El binario, los cambios ajenos y las ilustraciones locales quedan fuera del índice.

## B140 — PPTX definitivo en Drive y enlace en el PR #25

Registro del 7 de diciembre de 2026, P-ME-217. La [v6 definitiva](https://docs.google.com/presentation/d/100pMUVb60nabr6tP9tfg6Y-_c06AZMGB/edit?usp=drivesdk&ouid=117903674529989673913&rtpof=true&sd=true) se subió en formato PPTX a «Seminario IIE-3T — Materiales de clase». La lectura posterior de Drive confirmó la carpeta y el tamaño de 3 268 961 bytes. Su SHA256 coincide con el documentado en B139. Se agregó el enlace a la descripción del PR #25. Los registros de esta entrega quedaron locales.

Actualización P-ME-218. Miguel autorizó versionar el registro de la subida en el PR #25 en borrador. El commit se limita al registro documental.

## B141 — Conciliación de registros tras el PR #31

Registro del 7 de diciembre de 2026, P-ME-219. La integración del PR #31 dejó conflictos entre las ramas en la bitácora, el plan y el registro de prompts. Se integró la base `ee733b5` en la rama de canicas y se conservaron ambas aportaciones. Las colisiones P-ME-198 y P-ME-199 se resolvieron conforme a la concordancia de Miguel. El blog y sus archivos generados coinciden con main. El PR #25 se mantiene en borrador.

## B142 — Viñetas para el contexto histórico de Bayes

Registro del 7 de diciembre de 2026, P-ME-222. Se revisaron los cambios de texto de la v6 frente a la copia local de la revisión de idioma y el render de las cinco láminas con cambios de redacción o contenido. Se preparó una lámina editable separada con retratos de De Moivre, Hume y Price y el encabezado del ensayo póstumo para Bayes. La controversia sobre el retrato atribuido a Bayes se documentó en las notas junto con los créditos de las cuatro imágenes.

Propuesta: `output/Introduccion_Bayes-v6-diapositiva-03-propuesta.pptx`. Se verificaron una sola lámina, cuatro imágenes con texto alternativo, créditos en las notas, idioma `es-MX` y diferencias visuales limitadas a la franja bajo los recuadros. El archivo fuente v6 conserva su huella SHA256. Pendiente de selección por Miguel.

## B143 — Chabelo y Monty Hall en la apertura del desafío

Registro del 8 de diciembre de 2026, P-ME-223. Se preparó una propuesta independiente con retratos ilustrados de Chabelo y Monty Hall orientados uno hacia el otro sobre la viñeta del juego. Los retratos se generaron con ImageGen y las notas identifican el encuentro imaginario y las fuentes biográficas. Se conservaron las instrucciones y la pausa ya planteadas en la v6.

Propuesta: `output/Introduccion_Bayes-v6-diapositiva-02-propuesta.pptx`. Se comprobaron una sola diapositiva, los rótulos editables en español de México, las notas y diferencias visuales limitadas al área sobre la viñeta. Se preservó la huella SHA256 de la v6. Pendiente de selección por Miguel.

## B144 — Actualización de la presentación Introducción a Bayes v6

Registro del 8 de diciembre de 2026, P-ME-224. Miguel actualizó el PPTX de 18 diapositivas e incorporó los retratos de Chabelo y Monty Hall en el desafío, así como las viñetas del contexto histórico. Se verificaron la integridad del paquete, los folios 01–18 y la presencia del enlace al video de Monty Hall en la diapositiva 12.

Se actualizó la [v6 en Drive](https://docs.google.com/presentation/d/100pMUVb60nabr6tP9tfg6Y-_c06AZMGB/edit?usp=drivesdk&ouid=117903674529989673913&rtpof=true&sd=true) dentro de «Seminario IIE-3T — Materiales de clase», con el mismo identificador. La lectura posterior confirmó 4 419 533 bytes y SHA256 `6bd0fd16e4a426574b6226bcb17e515e49f12473ec29a5d70e91d30e4b3875bc`, iguales a los de la copia local. El registro acompaña la actualización del PR #25 en borrador.

## B145 — Preparación de la sesión «Entender Bayes despacito»

Registro del 8 de diciembre de 2026, P-ME-225. Con el PR #25 integrado en `main`, se preparó el [guion docente](docs/SESION-BAYES-2026-12-11.md) y se registró la cita del viernes 11 de diciembre, 14:00–15:00, con 45 minutos para Bayes y 15 para dar seguimiento a la evolución de la semilla sobre IA. La ficha de la app describe ese seguimiento de forma general. Queda pendiente comprobar la publicación tras integrar el PR de agenda.

Se ejecutó `scripts/site.py check` (26 páginas verificadas) y pasaron las dos pruebas del calendario. Se cotejaron la ficha y el iCalendar de la salida del blog y se comprobó que el paquete de la PWA contiene una sola cita para el 11 de diciembre, con los bloques de 45 y 15 minutos.

### Enlace a la presentación y directiva de agenda

Actualización P-ME-226, registrada el 8 de diciembre de 2026. La ficha del 11 de diciembre enlaza la copia pública de Introducción a Bayes v6 en `blog/presentaciones/`, con el mismo mecanismo que el encuentro anterior. El PPTX tiene 4 419 533 bytes y SHA256 `6bd0fd16e4a426574b6226bcb17e515e49f12473ec29a5d70e91d30e4b3875bc`. Se añadió a `AGENTS.md` el procedimiento para registrar, verificar y publicar citas del seminario. La comprobación de producción queda pendiente del PR #32.

Pasaron `scripts/site.py check` y las dos pruebas de calendario. La salida de Quarto conserva la huella del PPTX; el paquete de la PWA emitió el enlace canónico y la misma cita iCalendar en un ensayo con la copia generada de la v6.

### Corrección del Deploy Preview del Tablero

Actualización P-ME-227. El [preview del blog](https://deploy-preview-32--seminario-iie.netlify.app/) sirvió la presentación v6 con HTTP 200. El empaquetador anterior falló al buscar el mismo archivo en el blog de producción, que devolvió HTTP 404. En el contexto `deploy-preview`, el Tablero ahora incluye las presentaciones enlazadas en la salida del PR y apunta a ellas desde su propia vista previa. El enlace canónico del despliegue de producción conserva su cotejo de huella.

La prueba de empaquetado local con el contexto de Deploy Preview generó el enlace y un PPTX con la misma huella que la salida de Quarto. Pasaron la suite Python, incluida la regresión de vistas previas, y las dos pruebas del calendario.

## B147 — Una sola sesión visible en la Agenda

Registro del 8 de diciembre de 2026, P-ME-229. El Tablero elige la sesión en curso o la siguiente confirmada o reprogramada y actualiza la selección al terminar el encuentro. Las tareas conservan su vista y el calendario su historial. La regla también usa la duración habitual de una hora para avisos de sesión de Supabase que solo registran inicio. Pendiente de publicar y comprobar en producción.

Pasaron cuatro pruebas de calendario, veinte pruebas Python y la verificación de Quarto de 26 páginas. El paquete de la PWA mostró únicamente «Entender Bayes despacito» con la fecha de referencia del 8 de diciembre; la suscripción conservó las citas del 18 de noviembre y 11 de diciembre. El archivo de agenda iCalendar quedó idéntico.

2026-12-03 · P-ME-230 · PWA publicada probada con sesión existente: Actualizar lecturas falla y mantiene catálogo anterior. Endpoint de la configuración publicada devuelve HTTP 404 NOT_FOUND para sync-reading-catalog, función no disponible. Drive: cuatro PPTX descargados a .local/drive-materiales/2026-12-03, tamaño/CRC/SHA-256 verificados; IIE v5 coincide con output, tres versiones Bayes recuperadas localmente. Diagnóstico en docs/VERIFICACION-PWA-DRIVE-20261203.md. Pendiente activar servidor y repetir prueba; no se despliega ni modifica Drive/Zotero.

2026-12-04 · P-ME-231–206 · Alta de Pita solicitada, correo recibido y omitido de Git. Consulta por correo en Auth sin coincidencias. Panel autenticado mediante acceso GitHub existente; creación directa sin contraseña rechazada por validación Password is required. No se creó usuario ni se estableció contraseña. Invitación por correo preparada, sin enviar; pendiente autorización del envío y posterior membresía de Lecturas como participante sin coordinación. Sin cambios a otras cuentas.

2026-12-04 · P-ME-233 · Supabase confirmó envío de invitación a Pita mediante el panel Auth. Cuenta invitada comprobada por lectura posterior y membresía reading_members creada como Pita, coordinator=false. Permisos SQL con su identidad autenticada: can_access_readings() verdadero, can_access_readings(true) falso, consultas de catálogo y Lecturas correctas, cero semillas de otros autores visibles. Commit de membresía y segunda lectura correctos. No se estableció contraseña ni se accedió al buzón de Pita; pendiente que reciba la invitación y pruebe su ingreso personal al Tablero. Registro anterior de bloqueo superado. Correo y UUID excluidos de esta anotación pública.

2026-12-07 · P-ME-234 · Fetch de origin y pull --ff-only origin main desde miguel/verificar-pwa-drive: ya actualizado en e470e8f. Cambios documentales locales P-ME-230–233 preservados sin commit. Rama remota miguel/chequeo-diario-semillero contiene c018ca1 y 575110d, no integrados en main ni fusionados aquí. Introduccion_Bayes-v3.pptx consultada en Drive mediante conector: versión modificada el 2026-12-04, idéntica byte por byte a la copia local del 3 de diciembre. Inspección OOXML: 14 diapositivas; la 12, De una canica a una muestra, conecta composiciones, extracción con reposición y diagnóstico con el ejercicio en R. Sustituye la diapositiva 12 sobre distintas previas de v2: no aumenta el total a 15. No se encontró en esta conversación la formulación original de la propuesta adicional, por lo que la equivalencia con lo recordado por Miguel requiere distinguir el tema; no se modifica ni renderiza el PPTX.

2026-12-07 · P-ME-235 · Propuesta gráfica independiente de la diapositiva 5 de Introduccion_Bayes-v3: 12 recuadros en el orden original, 8 tazas de té, 5 galletas y 4 coincidencias. Arte vectorial nativo editable, guiones para ausencia y preguntas conservadas; no se modifica la presentación de origen. Constructor en presentaciones/propuesta-te-galletas.mjs. Entrega de una diapositiva en output/te-galletas/Diapositiva-05-te-y-galletas.pptx y vista previa propuesta.png; composición también guardada en una presentación de trabajo de Spaces. Verificados conteos, notas, tamaño 1280×720, tipografía Aptos, integridad del paquete, geometría y reimportación; recibo en .local/te-galletas/validation.json. Inspección visual a tamaño completo sin recortes. Primer control detectó fallback Arial por campo fontFamily incorrecto; se corrigió a typeface y se repitió con cero hallazgos. No se comprobó en PowerPoint nativo ni se incorporó al blog.

2026-12-07 · P-ME-236 · Diapositiva 6 de Introduccion_Bayes-v3 extraída sin modificar la fuente. Viñeta nativa de 12 clientes añadida a la derecha en tres columnas y cuatro filas, con los pedidos originales y guiones para ausencia. Tabla editable, explicación y P(G|T)=4/8=0.5 conservadas. Constructor presentaciones/propuesta-diapo06-vineta.mjs reutiliza P-ME-235. Entrega output/te-galletas/Diapositiva-06-con-vineta.pptx y vista previa propuesta-06.png. Comprobados igualdad de tabla y textos originales normalizando saltos de línea, 12 recuadros/8 tazas/5 galletas, una diapositiva, integridad, geometría, fuentes de referencia Calibri/Aptos y reimportación. Recibo .local/te-galletas/validation06.json. Inspección visual completa sin recortes; no probado en PowerPoint nativo. Controles iniciales requirieron declarar explícitamente la tabla nativa y las familias de referencia antes de completar el finalizador. Sin cambios al blog ni a la v3.

2026-12-07 · P-ME-237 · Diapositiva puente independiente entre la 8 y la 9: coocurrencia de té/galletas, conjunta 4/12, universo condicionado de 8 y P(G|T)=4/8=0.5. Diagrama nativo con conteos 4,4,1,3 y regla del producto en dos sentidos; notas aclaran que las áreas no están a escala. Fuente en presentaciones/puente-coocurrencia.mjs; PPTX de una diapositiva y vista previa en output/te-galletas/Puente-08-09-coocurrencia.pptx y puente-coocurrencia.png. Finalizador correcto en integridad, geometría, Aptos, tamaño y reimportación; revisión visual completa sin recortes. No se modifica la v3. Guía docente localizada en origin/octavio/introduccion-bayes, dd94ab32741f443095b713cb0d1f9c180a635aef, ejercicios/tres-bolsas/introduccion-bayes/materiales-docentes/Guia_docente_Bayes.docx; README atribuye la propuesta a Octavio (P-OE-005). Se entrega enlace GitHub, sin afirmar integración en main.

2026-12-07 · P-ME-238 · Diapositiva puente ajustada: la ecuación muestra explícitamente P(G|T)=P(T∩G)/P(T)=(4/12)/(8/12)=4/8=0.5, con fracciones nativas editables. Fuente actualizada en presentaciones/puente-coocurrencia.mjs y nueva entrega output/te-galletas/Puente-08-09-coocurrencia-r2.pptx, conservando la anterior. Comprobadas una diapositiva, cifras, integridad, geometría, tipografía y reimportación; revisión visual a tamaño completo correcta. Vista previa puente-coocurrencia-r2.png y recibo .local/te-galletas/validation-puente-r2.json. No se modifica la v3.

2026-12-07 · P-ME-239 · Propuesta reflexiva independiente después de la diapositiva 9: ¿En qué sentido Bayes expresa aprendizaje? Contrasta P(T)=2/3 con P(T|G)=4/5 para el mismo cliente desconocido, caracteriza el aprendizaje como actualización de probabilidades con evidencia y pregunta qué observación produciría otro cambio. Notas distinguen actualización de incertidumbre de cambio físico, causalidad, estimación de parámetros o validación del modelo; comprobación con no G da 4/7. Fuente en presentaciones/reflexion-bayes-aprendizaje.mjs; entrega de una diapositiva output/te-galletas/Reflexion-despues-09-Bayes-y-aprendizaje.pptx y vista previa reflexion-bayes-aprendizaje.png. Aritmética exacta cotejada con Fraction, una diapositiva, finalizador correcto en integridad/geometría/Aptos/reimportación y revisión visual completa. No se modifica la v3 ni el blog.

2026-12-08 · P-ME-240–241 · Recuperada conexión tras fallo DNS y transporte de GitHub. Registros locales respaldados y cotejados en .local/sync-20261208 antes de avanzar miguel/verificar-pwa-drive hasta origin/main f4ecd9c. Sus P-ME-204–213 colisionaban con instrucciones ya publicadas: conciliados como P-ME-230–239 con tabla de correspondencia y textos originales preservados. Conservados los cambios remotos de v6 y agenda. No hay PR abierto de esta rama según búsqueda remota; se prepara uno nuevo para registros y fuentes de propuestas, sin incluir PPTX locales ni archivos ajenos.

Verificación de entrega P-ME-240–241: scripts/site.py check reejecutó R/Python y comprobó 26 páginas, enlaces y límites; renv consistente y pip correcto. Diferencias incidentales de tres archivos generados restauradas desde HEAD y check_site posterior correcto. Pasaron ocho pruebas de política del repositorio y comprobación de sintaxis de las cuatro fuentes JavaScript. Cotejados textos literales de los diez prompts locales antes/después de conciliarlos y unicidad de IDs. Se conserva un espacio final literal del mensaje original de Pita, conforme al registro fiel. No se ejecuta fusión a main.

2026-12-08 · P-ME-242 · Actualizada la ficha del viernes 11 de diciembre con dudas rápidas, Bayes con catafixia, té y galletas y canicas, y seguimiento de la semilla sobre IA. Se ajustó el inicio de Bayes a las 14:05 para completar 60 minutos sin empalmes. Se conservó el UID y se incrementó la secuencia a 1. Pasaron las cuatro pruebas del calendario y la verificación de Quarto de 26 páginas. Cotejados en la salida una sola cita para esa fecha, los tres horarios, la ficha vigente y la presentación v6, idéntica a su fuente. Pendiente de integración y comprobación en producción.

2026-12-08 · PR #35 · Miguel aprobó el ajuste a las 14:05 y autorizó integrar. GitHub confirmó el merge hacia main en 1d234d2. En la Agenda pública de https://dash-seminario-iie.netlify.app/app/ se observó una sola ficha vigente, confirmada para el viernes 11, con los tres bloques y el enlace a Bayes v6. Los dos dominios de producción sirvieron agenda.ics con el UID original, secuencia 1 y los horarios corregidos. La descarga del blog coincidió byte por byte con la fuente. Verificación desde el navegador y los archivos públicos, sin consultar el panel de Netlify ni el refresco de clientes de calendario. Main local actualizado por avance rápido y eliminada la rama de entrega tras comprobar su integración.

2026-12-08 · P-ME-244 · Simulación de integración del PR #34 (a0f3641) con main (1d234d2). Git detectó dos conflictos por adiciones al final de BITACORA.md y prompts/miguel.md. La propuesta es conservar las entradas P-ME-230–241 de la rama y P-ME-242 de main, en ese orden, conservando los textos originales. El PR no modifica archivos del blog. Queda pendiente aplicar y comprobar la resolución en la rama del PR.

2026-12-08 · P-ME-245 · Resueltos los dos conflictos del PR #34 al integrar el main de 1d234d2 en su rama. Cotejados byte por byte los registros de ambas ramas y los apuntes locales de publicación y revisión. Se conservaron en orden P-ME-230 a P-ME-245, sin duplicados. Pasaron la revisión del blog de 26 páginas, cuatro pruebas del calendario y la comprobación de sintaxis de las cuatro fuentes gráficas.


2026-12-09 · P-ME-246 · Retirada la descarga de la ficha de Bayes del 11 de diciembre. UID, horario y bloques conservados; revisión 2. Se documentó añadir el enlace autorizado después de celebrar la sesión. El generador iCalendar incluye el enlace absoluto cuando la ficha lo tiene; se actualizó la revisión de la cita histórica del 18 de noviembre para reflejar su descarga. Pasaron cinco pruebas del calendario y la reconstrucción de 26 páginas. Cotejadas fuentes y salida publicada local, con una sola cita de Bayes, bloques de 5, 40 y 15 minutos y sin PPTX en la ficha ni en su iCalendar. Pendiente integrar y verificar en producción.


2026-12-09 · P-ME-247 · PR #36 integrado en main (7c3116f). En la Agenda pública de https://dash-seminario-iie.netlify.app/app/ se abrió la ficha confirmada de Bayes del 11 de diciembre y se vieron los tres bloques sin botón de presentación; se ofrece el archivo del evento (.ics). El iCalendar público de ese dominio y el de https://seminario-iie.netlify.app/app/agenda.ics respondieron 200 y sirvieron una sola cita con el UID original, revisión 2, 14:00–15:00 h de Ciudad de México y sin enlace PPTX. Comprobación directa en navegador y por HTTP, sin consultar el panel de Netlify ni el refresco de clientes de calendario. Main local actualizado por avance rápido y rama de entrega integrada eliminada.


2026-12-11 · P-ME-248–249 · Miguel confirmó que se celebró la sesión de Bayes. Se añadió la descarga de la v6 a la cita original, revisión 3, con su horario y bloques intactos. El PPTX público coincidió con la copia de publicación por SHA-256. Pasaron las cinco pruebas del calendario y la reconstrucción de 26 páginas. Se cotejó una sola cita en la salida, con enlace y horario correctos. Pendiente integrar y verificar el calendario público.

## B148 — Revisión conceptual tras la fusión del ejercicio de canicas

Registro del 27 de diciembre de 2026, P-ME-250. El PR #25 se fusionó en main el 8 de diciembre (c985806). El checklist y la documentación distinguen esa integración de la revisión conceptual que Miguel y Octavio aún deben realizar. Se conservaron los antecedentes y se actualizaron las instrucciones para partir de main. En una copia separada desde d073a9d se comprobaron los enlaces al checklist y las seis casillas. Edge con Playwright conservó marcas y notas al descargar y reabrir la copia, sin errores JavaScript ni desbordamiento a 390 px. No se modificaron el modelo R ni el blog.

## B149 — Entrega para revisión con Octavio

Registro del 27 de diciembre de 2026, P-ME-251. Se prepara la entrega de B148 desde miguel/revision-conceptual-canicas, con base d073a9d de main verificada tras actualizar las referencias remotas. El trabajo se realizó en una copia separada para conservar los cambios ajenos. El nuevo PR debe permanecer en borrador y sin fusionar hasta la revisión conjunta.

## B150 — Envío del checklist actualizado a Octavio

Registro del 27 de diciembre de 2026, P-ME-252. Se envió en el hilo del ejercicio el HTML cotejado con c10c84b y el enlace al PR #38. El mensaje distingue la fusión del PR #25 de la revisión conceptual pendiente sobre la referencia 5:5 y el grado de condición. Gmail confirmó el envío y se comprobó en Enviados el destinatario y el archivo REVISION-OCTAVIO.html de 8734 bytes. Queda pendiente la revisión conjunta.

## B151 — Registro del envío en el PR #38

Registro del 27 de diciembre de 2026, P-ME-253. Miguel autorizó incorporar B150 y las instrucciones correspondientes a la rama miguel/revision-conceptual-canicas. El PR #38 queda abierto en borrador hasta la revisión del ejercicio con Octavio. La entrega se limita a la bitácora y al registro de prompts de la copia de trabajo separada.

## B152 — Transición didáctica de Bayes al juego de bolsas

Registro del 27 de diciembre de 2026, P-ME-254. Revisión propia del texto de Introduccion_Bayes-v6.pptx (14–17), Dinamica-bolsas-bicolores-v2.pptx (1–9), GUIA.md v0.3, INTRODUCCION-BAYES.md, guion del 11 de diciembre y D33. Se propone retomar el azul, añadir la composición inversa con una tarjeta y anticipar la segunda extracción antes de repartir contextos. R 4.6.0 con Rscript --vanilla, R/modelo.R, estimar_condicion(x,n,10) y resumir_posterior, previa principal, C1 con x rojas. Probabilidad de integridad tras azul 0.166667, azul–azul 0.121951 y azul–rojo 0.263158. Avisos de configuración regional sin interrupción. Propuesta pendiente de discusión con Octavio. Sin editar presentaciones ni materiales docentes.

## B153 — De Bayes v6 a Bolsas v3

27 de diciembre de 2026. P-ME-255. En la rama de revisión se prepararon el PPTX v3 y la copia Word del guion docente, ambos de 17 láminas o páginas, y se revisaron GUIA.md e INTRODUCCION-BAYES.md. El original de Octavio y Bayes v6 permanecen intactos. El generador se adaptó al validador actual y se corrigieron tamaños de letra. Pasaron integridad, geometría e importación. Revisadas vistas de las diapositivas y páginas renderizadas en Word en carta. Rscript --vanilla reprodujo 1/6, 5/41 y 5/19 con avisos regionales. Pendiente revisión pedagógica conjunta.

## B154 — Entrega de Bolsas v3 para revisión con Octavio

27 de diciembre de 2026, P-ME-256. Se subió [Bolsas v3](https://docs.google.com/presentation/d/1oQRbD3Aec8-SowcZXC-At4PIaTWdkBRA/edit?usp=drivesdk&ouid=117903674529989673913&rtpof=true&sd=true) como archivo nuevo a Seminario IIE-3T — Materiales de clase. Drive confirmó el formato PPTX, la carpeta y los 103 446 bytes. La huella SHA-256 coincide con la copia local (8928756377235dfeab14986c2254ad9d0b1922922857fa618f077dd5c275ced3). Se incluye en la rama del PR #38 el generador, las guías y la copia Word v3 junto al guion original. La revisión conjunta sigue pendiente y el PR debe permanecer abierto en borrador.
