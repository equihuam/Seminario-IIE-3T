# Revisar el ejercicio en otro equipo

El [PR #25](https://github.com/equihuam/Seminario-IIE-3T/pull/25) se fusionó en `main` el 8 de diciembre de 2026 (`c985806`). **La revisión conceptual con Octavio sigue pendiente.**

## Obtener el ejercicio desde main

Para una primera copia, ejecutar estos comandos en una ubicación propia.

```sh
git clone --branch main https://github.com/equihuam/Seminario-IIE-3T.git
cd Seminario-IIE-3T
```

En una copia existente, comprobar primero la rama y los cambios locales.

```sh
git status --short --branch
git fetch origin
```

Si hay cambios pendientes, conservarlos antes de cambiar de rama. Con la copia limpia, actualizar por avance rápido.

```sh
git switch main
git merge --ff-only origin/main
```

Si el avance rápido falla, revisar la divergencia antes de continuar. Registrar la versión que se revisa con `git rev-parse --short HEAD`.

## Revisar y ejecutar

1. Consultar la [actividad breve de Bayes](INTRODUCCION-BAYES.md) y ver la [transición entre dos y once composiciones](GUIA.md#introducción-a-bayes-antes-del-muestreo). Abrir `Seminario-IIE-3T.Rproj` en RStudio para la ejecución.
2. Examinar `datos/contextos.csv` y `datos/recetas.csv`: son datos sintéticos incluidos, suficientes para ejecutar la práctica.
3. Desde Terminal, en la raíz, ejecutar:

```sh
Rscript --vanilla ejercicios/tres-bolsas/tests/test-modelo.R
Rscript --vanilla ejercicios/tres-bolsas/simular.R ejercicios/tres-bolsas/resultados-octavio-01
```

La versión comprobada es R 4.6.0. Si Rscript no está en PATH, usar la ruta de la instalación propia. Solo requiere bibliotecas incluidas en R. La salida debe ser una carpeta nueva; conservar las corridas anteriores. No ejecutar instaladores por defecto ni modificar preferencias globales. Si el inicio del perfil se demora, la ruta `--vanilla` es la comprobada; véase [VERIFICACION.md](VERIFICACION.md).

4. Empezar por `resultado_principal.csv` y `probabilidad_integridad.png`: probabilidad de integridad frente al indicador real. Conservar el análisis del grado Z en `comparacion.csv`, `posterior_condicion.csv`, `sensibilidad_previas.csv` y `condicion.png`.
5. Abrir el [checklist de revisión](REVISION-OCTAVIO.html) en el navegador. Anotar dudas y acuerdos y usar «Descargar copia con mis anotaciones» antes de cerrar. Las notas se conservan en esa copia.

## Qué llega con Git y qué no

Git incluye guía, código, recetas sintéticas, pruebas, manifiesto y generador de diapositivas. Los resultados se regeneran localmente. Los originales de Dropbox tampoco viajan con Git: no son necesarios para ejecutar la nueva variante; ubicación y huellas en el [README](README.md).

La [presentación Bolsas v3 en Drive](https://docs.google.com/presentation/d/1oQRbD3Aec8-SowcZXC-At4PIaTWdkBRA/edit?usp=drivesdk&ouid=117903674529989673913&rtpof=true&sd=true) enlaza Bayes v6 con la dinámica mediante tres diapositivas iniciales. El [guion docente actualizado](introduccion-bayes/materiales-docentes/Guia-docente-Bayes-y-bolsas-v3.docx) está en Git. El PPTX se descarga por separado. El generador `presentaciones/crear-bolsas-bicolores.mjs` requiere el runtime de presentaciones de Codex; R por sí solo no genera ese PPTX. El [registro de aportaciones](../../docs/aportaciones/README.md#introducción-a-bayes) identifica la copia de Drive del PPTX de introducción y su huella.

## Revisión conceptual con Octavio

Acordar si la referencia 5:5 define el evento de integridad y cómo comunicar su probabilidad posterior junto con el grado Z y su incertidumbre. Registrar la fecha, los acuerdos, las discrepancias y las tareas que queden abiertas. La fusión del código por sí sola no acredita este acuerdo.

Para proponer ajustes, crear una rama nueva desde `main` actualizado y abrir otro PR. Coordinar quién edita cada material y conservar las instrucciones de cada colaborador en su registro de prompts.
