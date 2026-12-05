# Cambios

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/); versiones según [SemVer](https://semver.org/lang/es/).

## [1.1.0] - 2026-12-05

Se instala encima de la 1.0.0 y conserva toda la partida (misma firma, mismo `appId`, datos nuevos en claves aparte).

### Agregado
- **Cuarto de My Melody:** cama donde duerme. De día es una siesta y se despierta sola; de noche (de 9 pm a 6 am) sigue dormida aunque se cierre el juego y a la mañana amanece descansada, con un premio una vez por día. La ventana muestra el día, el atardecer o la luna según la hora.
- **Energía:** cuarta barrita. Baja con las horas despierta y con el ejercicio; con sueño bosteza, se le cierran los ojitos y pide su camita.
- **Pasear:** la barra de abajo tiene una segunda página para salir de la casa, con telón de cambio.
- **Gimnasio:** trotadora (corre hasta cansarse, se baja sola y le da sed), pesitas y bebedero.
- **Playa:** olas y música tropical generadas por código, huellas en la arena, tres conchitas por día y Hello Kitty bajo la sombrilla, con diez charlas que van rotando.
- **Refri de tres páginas** (18 comidas): ensalada, omelette, bistec, yogur con frutas, agua, jugo de naranja y café, que la deja "eléctrica" unos segundos. Las bebidas quitan la sed.
- **Diez encargos nuevos** (26 en total) repartidos entre la cocina, su cuarto, el gimnasio y la playa.
- **Frase del día:** 70 frases, una distinta cada día al entrar, más comentarios sueltos según el ambiente y 12 consejos de mamá nuevos.
- **Recordatorio de noche (solo en el APK):** si un día no entra, llega un solo aviso desde las 10:30 pm (Android puede demorarlo hasta una hora). Se enciende o apaga en Opciones.

### Cambiado
- Los días sin entrar ahora cuentan de verdad: a los 2 días está sucia y triste, y a los 4 llora (en la 1.0.0 solo pasaba con el botón de prueba). La suciedad se guarda al cerrar el juego. No se aplica la primera vez que se abre esta versión.
- Si el juego queda abierto de un día para otro, al volver da el saludo, el regalo del día y los encargos nuevos.
- El encargo de pasear por la casa pide los cinco ambientes.
- El sonido se detiene cuando el juego pasa a segundo plano.
- La canasta de mamá ya no cuenta el agua, el café ni el rakkyo como comida.

## [1.0.0] - 2026-11-20

Primera versión oficial, entregada como APK para Android.

### Agregado
- My Melody en 3D hecha por código (contorno de tinta, sombreado de caricatura), con caras, resortes y reacciones a cariño, caricias y manotazos.
- Pantallas al estilo DS/Wii: dedicatoria o consejo de mamá, logo, título con ficha, opciones y créditos con foto.
- Cuatro ambientes (sala, cocina, baño y patio), con cambio de ambiente animado.
- Cocina: silla, refri de dos páginas con 11 comidas, hambre en tiempo real, tiendita con corazones y canasta de mamá.
- Corazones con topes diarios y racha de días seguidos en el regalo diario.
- Baño: jabón con espuma, regadera, secado; suciedad y tristeza si pasan días sin visita.
- Patio: columpio con física de péndulo y vuelta completa, flores que crecen con los días, ramo para el florero de la sala y Kuromi espiando.
- Encargos del día (16 tipos), Notas Rosas, deseos cada 8 Notas (cartas y Kuromi Note) y final especial de la Nota 100 con aguas termales.
- Funciona sin internet: three.js y la letra van incluidos, y el sonido se genera con código.
- APK con Capacitor 7: horizontal, pantalla completa, ícono y pantalla de inicio propios.
- Prueba automática "mono loco" con invariantes de estado.

[1.1.0]: ../../releases/tag/v1.1.0
[1.0.0]: ../../releases/tag/v1.0.0
