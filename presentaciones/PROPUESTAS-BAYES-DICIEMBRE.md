# Propuestas independientes para Introducción a Bayes v3

Material preparado el 7 de diciembre de 2026 para incorporación manual por el equipo. Son antecedentes de diseño: `main` ya contiene una v6 consolidada. Esta entrega no reemplaza esa presentación ni incorpora borradores al blog.

| Instrucción conciliada | Fuente editable | Producto local entregado |
| --- | --- | --- |
| P-ME-235 | `propuesta-te-galletas.mjs` | `output/te-galletas/Diapositiva-05-te-y-galletas.pptx` |
| P-ME-236 | `propuesta-diapo06-vineta.mjs` | `output/te-galletas/Diapositiva-06-con-vineta.pptx` |
| P-ME-237–238 | `puente-coocurrencia.mjs` | `output/te-galletas/Puente-08-09-coocurrencia-r2.pptx` |
| P-ME-239 | `reflexion-bayes-aprendizaje.mjs` | `output/te-galletas/Reflexion-despues-09-Bayes-y-aprendizaje.pptx` |

Los PPTX, imágenes de revisión y recibos son resultados locales excluidos de Git. Las fuentes se ejecutan con el JavaScript de Artifact Tool del entorno de presentaciones de Codex, sin instalar dependencias en el proyecto. Las funciones `buildTeaSlide`, `buildBridge` y `buildReflection` reciben una presentación vacía de 1280 × 720; `modifySlideSix` recibe la v3 original de catorce diapositivas y conserva solo su sexta diapositiva, a la que añade la viñeta. No ejecutar esta última sobre la v6.

Para reconstruir, crear una presentación con `Presentation.create({slideSize:{width:1280,height:720}})`, importar la función correspondiente y ejecutarla. Para la sexta, usar `PresentationFile.importPptx` con una copia autorizada de `Introduccion_Bayes-v3.pptx` antes de llamar a `modifySlideSix`. Exportar con `PresentationFile.exportPptx`, renderizar e inspeccionar la única diapositiva y aplicar el finalizador de la guía de presentaciones. El original v3 procede de Drive, ID `1KAmz133-F4iLJoarh5hEkEY9ryadWE8A`; su huella está en el diagnóstico del 3 de diciembre.

La actividad conserva doce clientes: ocho con té, cinco con galleta, cuatro con ambos y tres con ninguno. El puente explicita `(4/12)/(8/12)=4/8=0.5`; la reflexión usa `P(T)=2/3` y `P(T|G)=4/5`. Son ejemplos ficticios y propuestas didácticas asistidas por IA, no resultados ecológicos ni acuerdos docentes. Las notas contienen los límites de interpretación y las fuentes.

La correspondencia con los IDs de trabajo anteriores está en [CONCORDANCIA-MIGUEL.md](../prompts/CONCORDANCIA-MIGUEL.md). Los resultados se revisaron visualmente y pasaron los controles de integridad, geometría, fuentes y reimportación descritos en la bitácora. No se afirma una prueba en PowerPoint nativo.
