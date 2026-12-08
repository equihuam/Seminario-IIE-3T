# Entender Bayes despacito

Guion para coordinación. Viernes 11 de diciembre de 2026, de 14:00 a 15:00, hora de la Ciudad de México.

## Antes de la sesión

- Abrir la [presentación v6 en Drive](https://docs.google.com/presentation/d/100pMUVb60nabr6tP9tfg6Y-_c06AZMGB/edit?usp=drivesdk&ouid=117903674529989673913&rtpof=true&sd=true). La copia de trabajo se conserva en `output/Introduccion_Bayes-v6.pptx`.
- Tener papel y lápiz. Si se hará una extracción física, preparar dos bolsas opacas de diez canicas: una con cinco azules y cinco del otro color, la otra con una azul y nueve del otro color. Para trabajar sin bolsas, usar el mismo conteo en papel o el [simulador autónomo de Octavio](../ejercicios/tres-bolsas/introduccion-bayes/simulador.html).
- Tener a mano la versión de la semilla sobre IA que su autor elija comentar y su formulación anterior, si está disponible.

## 14:00–14:45 · Entender Bayes despacito

**Objetivo.** Explicar por qué cambia el denominador al invertir una pregunta condicional y usar evidencia para actualizar una probabilidad.

| Hora | Dinámica |
| --- | --- |
| 14:00–14:05 | Mostrar la diapositiva 2. Dar 15 segundos para decidir en silencio y recoger una votación rápida. Reservar la discusión. |
| 14:05–14:12 | Usar las diapositivas 3–5 para distinguir «¿qué observación espero si conozco la condición?» de «¿qué puedo inferir si ya observé algo?». |
| 14:12–14:27 | Con las diapositivas 6–11, contar los clientes de té y galletas y comparar los denominadores. Si T es pedir té y G es pedir galletas, P(G dado T) = 4/8 y P(T dado G) = 4/5. Las dos rutas a la intersección dan 4/12. |
| 14:27–14:34 | Retomar la votación con las diapositivas 12–13. Identificar previa, verosimilitud, evidencia y posterior. En Monty Hall, explicitar que el presentador conoce la ubicación del auto, siempre abre una puerta con cabra y siempre ofrece cambiar. Con estas reglas, cambiar gana en 2/3 de los juegos. |
| 14:34–14:45 | Usar las diapositivas 14–17 y el [ejemplo de dos bolsas](../ejercicios/tres-bolsas/INTRODUCCION-BAYES.md#una-extracción-de-una-de-dos-bolsas--7-minutos). Elegir la bolsa con probabilidad 1/2 para cada una. Al observar azul, las dos rutas pesan 1/4 y 1/20, de modo que la posterior de la referencia 5:5 es 5/6. |

**Comprobación rápida.** Si sale el otro color, ¿cuál es la probabilidad de haber elegido la bolsa de referencia? Respuesta esperada: (1/2 × 5/10) / (1/2 × 5/10 + 1/2 × 9/10) = 5/14. Pedir que expliquen qué representa el denominador y qué se actualiza al observar el color. Si falta tiempo, hacer la comprobación con la canica azul y reservar el cálculo de 5/14.

## 14:45–15:00 · Seguimiento de la semilla sobre IA

1. **5 min.** La persona que prepara la semilla presenta qué cambió en la pregunta o el alcance y qué motivó el cambio.
2. **7 min.** El grupo identifica una duda prioritaria o una alternativa que convenga contrastar.
3. **3 min.** Acordar un siguiente paso verificable, quién se hará cargo y cuándo revisarlo.

Al cerrar, registrar una dificultad agregada sobre Bayes y el siguiente paso que se acuerde para la semilla. Guardar por separado los materiales de trabajo que se compartan para coordinación.
