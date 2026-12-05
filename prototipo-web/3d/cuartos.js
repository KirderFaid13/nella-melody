/* Nella Melody · fase 0 · los ambientes de la casa.
   Cada ambiente es un grupo propio, puestos uno al lado del otro sobre el eje X,
   como una casa de muñecas abierta. Aquí solo está el decorado: lo que My Melody
   hace en cada uno vive en escena3d.js. La sala se arma en escena3d.js. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const ANCHO_CUARTO = 18;

/* El índice de cada ambiente es fijo (se guarda en la partida): los nuevos van siempre al final.
   El dormitorio queda a la izquierda de la sala; el gimnasio y la playa están lejos de la casa
   y se llega con un telón, no caminando. 'lugar' agrupa los ambientes de un mismo sitio. */
export const CUARTOS = [
  { id: 'sala', nombre: 'Sala', x: 0, lugar: 'casa' },
  { id: 'cocina', nombre: 'Cocina', x: ANCHO_CUARTO, lugar: 'casa' },
  { id: 'bano', nombre: 'Baño', x: ANCHO_CUARTO * 2, lugar: 'casa' },
  { id: 'patio', nombre: 'Patio', x: ANCHO_CUARTO * 3, lugar: 'casa' },
  { id: 'dormitorio', nombre: 'Cuarto', x: -ANCHO_CUARTO, lugar: 'casa' },
  { id: 'gimnasio', nombre: 'Gimnasio', x: ANCHO_CUARTO * 7, lugar: 'gimnasio' },
  { id: 'playa', nombre: 'Playa', x: ANCHO_CUARTO * 10, lugar: 'playa' }
];
/* Los ambientes de la casa, de izquierda a derecha: así los recorren las flechas. */
export const ORDEN_CASA = [4, 0, 1, 2, 3];

/* h trae las herramientas de dibujo de escena3d.js: pintura, parte, elipsoide y texturaDe. */
export function construirCuartos(escena, h) {
  const { pintura, parte, elipsoide, texturaDe } = h;

  /* ---------- Piezas ---------- */

  function nuevoGrupo(x) {
    const g = new THREE.Group();
    g.position.x = x;
    escena.add(g);
    return g;
  }

  /* Mueble con esquinas redondeadas y contorno de tinta, como un juguete. */
  function mueble(padre, w, alto, d, color, x, y, z, radio = 0.16, borde = 0.035) {
    const r = Math.max(0.01, Math.min(radio, w / 2 - 0.01, alto / 2 - 0.01, d / 2 - 0.01));
    const obj = parte(new RoundedBoxGeometry(w, alto, d, 3, r), pintura(color), borde);
    obj.position.set(x, y, z);
    padre.add(obj);
    return obj;
  }
  function cilindro(padre, r1, r2, alto, color, x, y, z, borde = 0.03) {
    const obj = parte(new THREE.CylinderGeometry(r1, r2, alto, 32), pintura(color), borde);
    obj.position.set(x, y, z);
    padre.add(obj);
    return obj;
  }
  function bola(padre, rx, ry, rz, color, x, y, z, borde = 0.03) {
    const obj = parte(elipsoide(rx, ry, rz, 24, 16), pintura(color), borde);
    obj.position.set(x, y, z);
    padre.add(obj);
    return obj;
  }
  function disco(padre, radio, material, x, y, z, acostado) {
    const m = new THREE.Mesh(new THREE.CircleGeometry(radio, 40), material);
    if (acostado) { m.rotation.x = -Math.PI / 2; m.receiveShadow = true; }
    m.position.set(x, y, z);
    padre.add(m);
    return m;
  }
  const plano = (color) => new THREE.MeshBasicMaterial({ color });

  /* Piso, pared del fondo y zócalo de un ambiente. */
  function cascaron(g, texturaPiso, texturaPared, colorZocalo) {
    const piso = new THREE.Mesh(new THREE.PlaneGeometry(ANCHO_CUARTO, 30), pintura(0xffffff, { map: texturaPiso }));
    piso.rotation.x = -Math.PI / 2;
    piso.receiveShadow = true;
    g.add(piso);
    if (texturaPared) {
      const pared = new THREE.Mesh(new THREE.PlaneGeometry(ANCHO_CUARTO, 18), new THREE.MeshBasicMaterial({ map: texturaPared }));
      pared.position.set(0, 9, -5.2);
      g.add(pared);
    }
    if (colorZocalo !== undefined) {
      const zocalo = new THREE.Mesh(new THREE.BoxGeometry(ANCHO_CUARTO, 0.5, 0.2), pintura(colorZocalo));
      zocalo.position.set(0, 0.25, -5.1);
      g.add(zocalo);
    }
  }

  function flor(padre, x, y, z, color, escala = 1) {
    const f = new THREE.Group();
    f.position.set(x, y, z);
    f.scale.setScalar(escala);
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2;
      bola(f, 0.13, 0.13, 0.06, color, Math.cos(a) * 0.14, Math.sin(a) * 0.14, 0, 0.018);
    }
    bola(f, 0.09, 0.09, 0.07, 0xffd43b, 0, 0, 0.04, 0.018);
    padre.add(f);
    return f;
  }

  /* ---------- Cocina ---------- */

  const cocina = nuevoGrupo(CUARTOS[1].x);
  cascaron(cocina,
    texturaDe(64, 64, (g) => {
      g.fillStyle = '#fff4e8'; g.fillRect(0, 0, 64, 64);
      g.fillStyle = '#ffdbe6'; g.fillRect(0, 0, 32, 32); g.fillRect(32, 32, 32, 32);
    }, 6, 10),
    texturaDe(64, 64, (g) => {
      g.fillStyle = '#e2f6ea'; g.fillRect(0, 0, 64, 64);
      g.fillStyle = '#f4fcf7'; g.fillRect(0, 0, 14, 64);
    }, 9, 9),
    0xfffaf6);

  /* Refrigerador: en el paso 2, al tocarlo se abre el panel de comida. */
  const refri = new THREE.Group();
  refri.position.set(-5.4, 0, -3.9);
  cocina.add(refri);
  mueble(refri, 2.0, 4.1, 1.6, 0xfff1f6, 0, 2.05, 0, 0.3);
  /* Interior iluminado: se ve cuando la puerta de abajo se abre. */
  mueble(refri, 1.7, 2.4, 0.04, 0xeaf6ff, 0, 1.55, 0.79, 0.02, 0);
  [1.0, 1.85].forEach((y) => mueble(refri, 1.6, 0.05, 0.1, 0xffffff, 0, y, 0.82, 0.02, 0));
  bola(refri, 0.12, 0.14, 0.1, 0xff4f6d, -0.45, 1.16, 0.86, 0.015);
  bola(refri, 0.12, 0.14, 0.1, 0xff4f6d, -0.2, 1.16, 0.86, 0.015);
  cilindro(refri, 0.12, 0.12, 0.42, 0xffffff, 0.45, 1.26, 0.86, 0.015);
  mueble(refri, 0.5, 0.22, 0.2, 0xffd36b, 0.2, 1.98, 0.86, 0.06, 0.015);
  /* Puerta de arriba (fija) y puerta de abajo, con bisagra a la izquierda. */
  mueble(refri, 2.0, 1.05, 0.12, 0xfff1f6, 0, 3.47, 0.86, 0.1);
  mueble(refri, 0.14, 0.6, 0.16, 0xf589b8, 0.78, 3.4, 0.95, 0.06, 0.02);
  const puertaRefri = new THREE.Group();
  puertaRefri.position.set(-1.0, 0, 0.86);
  refri.add(puertaRefri);
  mueble(puertaRefri, 2.0, 2.6, 0.12, 0xfff1f6, 1.0, 1.55, 0, 0.1);
  mueble(puertaRefri, 0.14, 0.9, 0.16, 0xf589b8, 1.78, 2.2, 0.09, 0.06, 0.02);
  [[0.5, 2.5, 0xffd43b], [0.9, 2.1, 0x9fdcab], [0.45, 1.5, 0xbfe0ff]].forEach(([x, y, c]) => {
    const iman = cilindro(puertaRefri, 0.13, 0.13, 0.06, c, x, y, 0.08, 0.02);
    iman.rotation.x = Math.PI / 2;
  });

  /* Mesada con hornallas, tetera y alacena */
  mueble(cocina, 4.6, 1.9, 1.5, 0xffffff, 0.4, 0.95, -4.3, 0.12);
  mueble(cocina, 4.85, 0.2, 1.75, 0xf589b8, 0.4, 1.98, -4.2, 0.07);
  mueble(cocina, 0.05, 1.5, 0.04, 0xead7df, 0.4, 0.95, -3.53, 0.02, 0);
  [-0.1, 0.9].forEach((x) => bola(cocina, 0.09, 0.09, 0.07, 0xf589b8, x, 1.3, -3.52, 0.02));
  [1.4, 2.3].forEach((x) => cilindro(cocina, 0.32, 0.32, 0.04, 0x5c3d42, x, 2.1, -4.3, 0));
  bola(cocina, 0.42, 0.36, 0.42, 0xf589b8, 1.4, 2.46, -4.3);
  bola(cocina, 0.1, 0.08, 0.1, 0xfffaf6, 1.4, 2.86, -4.3, 0.02);
  const pico = cilindro(cocina, 0.06, 0.1, 0.45, 0xf589b8, 1.85, 2.55, -4.3, 0.02);
  pico.rotation.z = -0.9;
  mueble(cocina, 4.2, 1.4, 0.9, 0xffffff, 0.4, 5.1, -4.7, 0.12);
  [-0.6, 1.4].forEach((x) => bola(cocina, 0.08, 0.08, 0.06, 0xf589b8, x, 4.7, -4.23, 0.02));

  /* Ventanita redonda */
  const marcoVentana = cilindro(cocina, 1.0, 1.0, 0.16, 0xfffaf6, -3.15, 4.3, -5.08);
  marcoVentana.rotation.x = Math.PI / 2;
  disco(cocina, 0.82, plano(0xbfe6ff), -3.15, 4.3, -4.98);
  mueble(cocina, 0.08, 1.64, 0.05, 0xfffaf6, -3.15, 4.3, -4.95, 0.03, 0);
  mueble(cocina, 1.64, 0.08, 0.05, 0xfffaf6, -3.15, 4.3, -4.95, 0.03, 0);

  /* Mesa con frutero y silla. En el paso 2, si la sueltas cerca de la silla, se sienta. */
  cilindro(cocina, 0.14, 0.24, 1.5, 0xfffaf6, 6.1, 0.75, -2.6);
  cilindro(cocina, 1.05, 1.05, 0.12, 0xffd9e6, 6.1, 1.56, -2.6);
  bola(cocina, 0.5, 0.2, 0.5, 0xfffaf6, 6.1, 1.72, -2.6);
  [[5.9, -2.5], [6.25, -2.7], [6.15, -2.4]].forEach(([x, z]) => bola(cocina, 0.13, 0.15, 0.13, 0xff4f6d, x, 1.95, z, 0.02));
  const silla = new THREE.Group();
  silla.position.set(4.6, 0, -1.9);
  cocina.add(silla);
  [[-0.38, -0.38], [0.38, -0.38], [-0.38, 0.38], [0.38, 0.38]].forEach(([x, z]) => cilindro(silla, 0.06, 0.06, 1.0, 0xfffaf6, x, 0.5, z, 0.02));
  mueble(silla, 1.0, 0.18, 1.0, 0xfffaf6, 0, 1.05, 0, 0.08);
  mueble(silla, 0.9, 0.14, 0.9, 0xf589b8, 0, 1.18, 0, 0.07, 0.025);
  mueble(silla, 1.0, 1.3, 0.16, 0xfffaf6, 0, 1.75, -0.45, 0.08);

  /* Tapete frente a la mesada */
  const tapeteCocina = disco(cocina, 1, pintura(0xc9ecd6), 0.4, 0.012, -2.6, true);
  tapeteCocina.scale.set(2.2, 0.8, 1);

  /* ---------- Baño ---------- */

  const bano = nuevoGrupo(CUARTOS[2].x);
  cascaron(bano,
    texturaDe(64, 64, (g) => {
      g.fillStyle = '#ffffff'; g.fillRect(0, 0, 64, 64);
      g.fillStyle = '#d8ecff'; g.fillRect(0, 0, 32, 32); g.fillRect(32, 32, 32, 32);
    }, 9, 15),
    texturaDe(64, 64, (g) => {
      g.fillStyle = '#e6f3ff'; g.fillRect(0, 0, 64, 64);
      g.strokeStyle = '#ffffff'; g.lineWidth = 4; g.strokeRect(0, 0, 64, 64);
    }, 18, 18),
    0xffffff);

  /* Bañera con patitas, agua y espuma. En el paso 4 ella se mete aquí. */
  const banera = new THREE.Group();
  banera.position.set(-3.5, 0, -2.8);
  bano.add(banera);
  mueble(banera, 4.4, 1.5, 2.3, 0xffffff, 0, 1.0, 0, 0.55);
  mueble(banera, 3.9, 0.1, 1.8, 0xbfe6ff, 0, 1.72, 0, 0.05, 0);
  [[-1.8, -0.9], [1.8, -0.9], [-1.8, 0.9], [1.8, 0.9]].forEach(([x, z]) => bola(banera, 0.18, 0.2, 0.18, 0xffd43b, x, 0.2, z, 0.02));
  [[-1.2, 0.3, 0.32], [-0.7, 0.5, 0.25], [1.0, -0.2, 0.3], [1.4, 0.4, 0.22], [0.3, 0.55, 0.2]].forEach(([x, z, s]) => {
    bola(banera, s, s * 0.8, s, 0xffffff, x, 1.84, z, 0.02);
  });
  mueble(banera, 0.18, 0.7, 0.18, 0xffd43b, -2.0, 2.05, -0.8, 0.07, 0.02);
  const cano = cilindro(banera, 0.07, 0.07, 0.5, 0xffd43b, -1.8, 2.35, -0.8, 0.02);
  cano.rotation.z = Math.PI / 2;
  /* Patito de goma */
  bola(banera, 0.26, 0.2, 0.22, 0xffd43b, 1.4, 1.98, 0.95);
  bola(banera, 0.15, 0.15, 0.15, 0xffd43b, 1.6, 2.25, 0.95);
  bola(banera, 0.08, 0.04, 0.06, 0xff9a3c, 1.78, 2.22, 0.95, 0.015);

  /* Regadera: el caño sube por la pared a un costado de la bañera (así no queda detrás de
     su cabeza) y un brazo la lleva por encima de ella, más alto que sus orejas. */
  cilindro(bano, 0.06, 0.06, 3.5, 0xd9dde3, -5.6, 3.65, -4.95, 0.02);
  const brazoDucha = cilindro(bano, 0.05, 0.05, 1.3, 0xd9dde3, -5.6, 5.4, -4.35, 0.02);
  brazoDucha.rotation.x = Math.PI / 2;
  /* La regadera mira en diagonal hacia la bañera: el agua le cae en la cabeza desde un costado. */
  const ducha = cilindro(bano, 0.16, 0.4, 0.26, 0xd9dde3, -5.45, 5.25, -3.7);
  ducha.rotation.set(0.25, 0, -0.75);

  /* Lavamanos y espejo */
  cilindro(bano, 0.22, 0.34, 1.6, 0xffffff, 4.4, 0.8, -4.3);
  bola(bano, 0.95, 0.32, 0.7, 0xffffff, 4.4, 1.75, -4.3);
  const marcoEspejo = cilindro(bano, 1.15, 1.15, 0.12, 0xf589b8, 4.4, 4.0, -5.08);
  marcoEspejo.rotation.x = Math.PI / 2;
  disco(bano, 0.95, plano(0xdff2ff), 4.4, 4.0, -5.0);
  const reflejo = disco(bano, 0.3, plano(0xffffff), 4.05, 4.35, -4.99);
  reflejo.scale.set(0.5, 1, 1);

  /* Toallero con toalla y repisa con frascos */
  const barraToalla = cilindro(bano, 0.05, 0.05, 1.6, 0xd9dde3, 1.4, 3.3, -5.0, 0.015);
  barraToalla.rotation.z = Math.PI / 2;
  mueble(bano, 1.2, 1.4, 0.12, 0xffb3cd, 1.4, 2.65, -4.96, 0.08);
  mueble(bano, 1.2, 0.12, 0.05, 0xffffff, 1.4, 2.35, -4.89, 0.03, 0);
  mueble(bano, 1.8, 0.12, 0.55, 0xffffff, 1.4, 4.7, -4.9, 0.05);
  [[0.9, 0xbfe0ff, 0.5], [1.35, 0xffd9e6, 0.65], [1.8, 0xfff0a8, 0.45]].forEach(([x, c, a]) => cilindro(bano, 0.16, 0.16, a, c, x, 4.76 + a / 2, -4.9, 0.02));

  /* Tapete frente a la bañera */
  const tapeteBano = disco(bano, 1, pintura(0xffc4d8), -3.5, 0.012, -0.9, true);
  tapeteBano.scale.set(1.9, 0.75, 1);

  /* ---------- Patio ---------- */

  const patio = nuevoGrupo(CUARTOS[3].x);
  cascaron(patio,
    texturaDe(128, 128, (g) => {
      g.fillStyle = '#aee3a4'; g.fillRect(0, 0, 128, 128);
      g.strokeStyle = '#c6eebb'; g.lineWidth = 3; g.lineCap = 'round';
      for (let i = 0; i < 46; i++) {
        const x = (i * 37) % 128, y = (i * 71) % 128;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x + 2, y - 9); g.stroke();
      }
    }, 8, 12),
    null);

  /* Cielo, sol, nubes y lomas */
  const cielo = new THREE.Mesh(new THREE.PlaneGeometry(ANCHO_CUARTO + 2, 16), new THREE.MeshBasicMaterial({
    map: texturaDe(4, 128, (g) => {
      const d = g.createLinearGradient(0, 0, 0, 128);
      d.addColorStop(0, '#9fd4ff'); d.addColorStop(0.7, '#d9efff'); d.addColorStop(1, '#fff2f7');
      g.fillStyle = d; g.fillRect(0, 0, 4, 128);
    }, 1, 1)
  }));
  cielo.position.set(0, 8, -6.8);
  patio.add(cielo);
  disco(patio, 0.95, plano(0xfff1a8), 5.6, 5.6, -6.7);
  disco(patio, 0.7, plano(0xffe066), 5.6, 5.6, -6.68);
  [[-4.5, 5.3, 0.7], [-3.6, 5.5, 0.55], [1.5, 6.1, 0.6], [2.4, 6.0, 0.45]].forEach(([x, y, r]) => {
    const nube = disco(patio, r, plano(0xffffff), x, y, -6.7);
    nube.scale.set(1.8, 0.8, 1);
  });
  bola(patio, 6.5, 2.2, 1, 0x9bd69a, -5, 0, -6.3, 0);
  bola(patio, 7.5, 1.7, 1, 0xa8dda0, 6, 0, -6.4, 0);

  /* Cerca blanca */
  mueble(patio, ANCHO_CUARTO, 0.18, 0.1, 0xffffff, 0, 0.75, -4.2, 0.05, 0.02);
  mueble(patio, ANCHO_CUARTO, 0.18, 0.1, 0xffffff, 0, 1.45, -4.2, 0.05, 0.02);
  for (let x = -8.5; x <= 8.5; x += 0.85) mueble(patio, 0.42, 1.9, 0.12, 0xffffff, x, 0.95, -4.12, 0.2, 0.02);

  /* Árbol con flores */
  cilindro(patio, 0.3, 0.42, 3.2, 0xc99a7a, -6.6, 1.6, -3.4);
  bola(patio, 1.5, 1.3, 1.2, 0x9fdcab, -6.6, 3.9, -3.4);
  bola(patio, 1.1, 1.0, 1.0, 0xa8e3b3, -7.4, 3.4, -3.0);
  bola(patio, 1.0, 0.95, 0.9, 0x9fdcab, -5.7, 3.5, -3.1);
  [[-6.2, 4.6, -2.5], [-7.2, 3.9, -2.2], [-5.5, 3.9, -2.4], [-6.9, 4.4, -2.6]].forEach(([x, y, z]) => flor(patio, x, y, z, 0xffb3cd, 0.8));

  /* Cantero de flores: las plantas las pone patio.js, que las hace crecer con los días. */
  mueble(patio, 3.6, 0.4, 1.3, 0xc99a7a, -3.2, 0.2, -3.0, 0.15);

  /* Columpio. En el paso 5 ella se sube y se empuja deslizando el dedo. */
  const columpio = new THREE.Group();
  columpio.position.set(4.3, 0, -2.8);
  patio.add(columpio);
  [-1.3, 1.3].forEach((x) => [-0.6, 0.6].forEach((z) => {
    const pata = cilindro(columpio, 0.09, 0.09, 4.5, 0xff9cc4, x, 2.1, z, 0.025);
    pata.rotation.x = z > 0 ? -0.28 : 0.28;
  }));
  const travesano = cilindro(columpio, 0.1, 0.1, 2.9, 0xff9cc4, 0, 4.25, 0, 0.025);
  travesano.rotation.z = Math.PI / 2;
  const hamaca = new THREE.Group();
  hamaca.position.set(0, 4.25, 0);
  columpio.add(hamaca);
  [-0.6, 0.6].forEach((x) => cilindro(hamaca, 0.03, 0.03, 3.2, 0xfff3de, x, -1.6, 0, 0.012));
  mueble(hamaca, 1.5, 0.16, 0.7, 0xf589b8, 0, -3.25, 0, 0.07);
  /* Zona de toque invisible: las cuerdas y las patas son muy finas para acertarles con el dedo. */
  const zonaColumpio = new THREE.Mesh(new THREE.BoxGeometry(3.0, 4.4, 1.8), new THREE.MeshBasicMaterial({ visible: false }));
  zonaColumpio.position.set(0, 2.2, 0);
  columpio.add(zonaColumpio);

  /* Caminito de piedras */
  [[-1.6, 1.6], [-0.4, 2.1], [0.9, 1.7], [2.0, 2.3]].forEach(([x, z]) => disco(patio, 0.42, pintura(0xf3e6ec), x, 0.015, z, true));

  /* ---------- Dormitorio (a la izquierda de la sala) ---------- */

  const dormitorio = nuevoGrupo(CUARTOS[4].x);
  cascaron(dormitorio,
    texturaDe(64, 64, (g) => {
      g.fillStyle = '#f8e3d3'; g.fillRect(0, 0, 64, 64);
      g.fillStyle = '#f1d3c0'; g.fillRect(0, 0, 64, 3); g.fillRect(0, 32, 64, 3);
      g.fillRect(20, 0, 3, 32); g.fillRect(44, 32, 3, 32);
    }, 5, 9),
    texturaDe(64, 64, (g) => {
      g.fillStyle = '#ece2fb'; g.fillRect(0, 0, 64, 64);
      g.fillStyle = '#f7f1ff';
      [[14, 16, 3.2], [46, 44, 3.2], [50, 10, 1.8], [18, 50, 1.8]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
    }, 9, 9),
    0xfffaf6);

  /* Cama: cabecera contra la pared y pies hacia la cámara. Ella se sienta recostada en la almohada. */
  const cama = new THREE.Group();
  cama.position.set(-1.9, 0, -2.9);
  dormitorio.add(cama);
  [[-1.4, -1.5], [1.4, -1.5], [-1.4, 1.5], [1.4, 1.5]].forEach(([x, z]) => cilindro(cama, 0.12, 0.1, 0.4, 0xf589b8, x, 0.2, z, 0.02));
  mueble(cama, 3.3, 0.36, 3.5, 0xfffaf6, 0, 0.5, 0, 0.12);
  mueble(cama, 3.1, 0.36, 3.3, 0xffffff, 0, 0.78, 0, 0.15);
  mueble(cama, 3.5, 2.4, 0.3, 0xf589b8, 0, 1.5, -1.78, 0.4);
  bola(cama, 0.42, 0.38, 0.06, 0xfffaf6, 0, 2.05, -1.6, 0.02);
  mueble(cama, 3.5, 0.8, 0.22, 0xf589b8, 0, 0.62, 1.78, 0.18);
  const almohada = bola(cama, 1.2, 0.5, 0.34, 0xffffff, 0, 1.5, -1.42);
  almohada.rotation.x = -0.45;
  /* Manta: tendida sobre el colchón, con el doblez blanco arriba. */
  mueble(cama, 3.16, 0.3, 2.3, 0xffc4d8, 0, 0.98, 0.52, 0.14);
  mueble(cama, 3.18, 0.34, 0.46, 0xffffff, 0, 1.0, -0.58, 0.12);
  [[-0.9, 0.3], [0.7, 0.9], [-0.2, 1.3], [1.0, 0.1]].forEach(([x, z]) => {
    const lunar = disco(cama, 0.16, plano(0xffe3ee), x, 1.135, z, true);
    lunar.receiveShadow = false;
  });
  /* El bulto de la manta sobre sus piernas: solo se ve con ella acostada. */
  const bultoManta = bola(cama, 0.98, 0.5, 0.86, 0xffc4d8, 0, 1.24, -0.42);
  bultoManta.visible = false;
  /* Zona de toque invisible, para acertarle a la cama con el dedo. */
  const zonaCama = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.6, 3.5), new THREE.MeshBasicMaterial({ visible: false }));
  zonaCama.position.set(0, 1.0, 0);
  cama.add(zonaCama);

  /* Mesita de luz con lámpara: de noche queda encendida. */
  mueble(dormitorio, 1.25, 1.3, 1.0, 0xfffaf6, 0.75, 0.65, -4.3, 0.14);
  bola(dormitorio, 0.09, 0.09, 0.07, 0xf589b8, 0.75, 0.8, -3.78, 0.02);
  cilindro(dormitorio, 0.2, 0.26, 0.12, 0xf589b8, 0.75, 1.36, -4.3, 0.02);
  cilindro(dormitorio, 0.05, 0.05, 0.55, 0xfffaf6, 0.75, 1.68, -4.3, 0.015);
  const pantallaLampara = cilindro(dormitorio, 0.3, 0.5, 0.6, 0xfff0a8, 0.75, 2.2, -4.3, 0.025);
  const luzLampara = new THREE.Mesh(new THREE.CircleGeometry(1.5, 40),
    new THREE.MeshBasicMaterial({ color: 0xfff3b8, transparent: true, opacity: 0.5, depthWrite: false }));
  luzLampara.position.set(0.75, 2.2, -4.0);
  luzLampara.visible = false;
  dormitorio.add(luzLampara);

  /* Ventana con cortinas: el cielo cambia con la hora (de día celeste, de noche azul con luna). */
  mueble(dormitorio, 3.5, 3.5, 0.2, 0xfffaf6, 4.4, 4.4, -5.1, 0.2);
  const cieloVentana = new THREE.MeshBasicMaterial({ color: 0xbfe6ff });
  disco(dormitorio, 1, cieloVentana, 4.4, 4.4, -4.99).scale.set(1.5, 1.5, 1);
  const luna = disco(dormitorio, 0.42, plano(0xfff6c9), 4.85, 4.85, -4.98);
  const sombraLuna = disco(dormitorio, 0.36, cieloVentana, 5.02, 4.95, -4.975);
  const estrellasVentana = [[3.7, 5.1], [4.0, 3.9], [4.9, 3.7], [3.5, 4.3]].map(([x, y]) => disco(dormitorio, 0.07, plano(0xfffbe0), x, y, -4.98));
  const nubeVentana = disco(dormitorio, 0.5, plano(0xffffff), 4.1, 4.1, -4.98);
  nubeVentana.scale.set(1.7, 0.75, 1);
  mueble(dormitorio, 0.14, 3.0, 0.24, 0xfffaf6, 4.4, 4.4, -5.02, 0.05);
  mueble(dormitorio, 3.0, 0.14, 0.24, 0xfffaf6, 4.4, 4.4, -5.02, 0.05);
  [2.75, 6.05].forEach((x) => mueble(dormitorio, 0.75, 4.1, 0.16, 0xffb3cd, x, 4.3, -4.92, 0.2));
  mueble(dormitorio, 4.5, 0.22, 0.3, 0xf589b8, 4.4, 6.4, -4.9, 0.1);

  /* Ropero, baúl de juguetes, estrellitas en la pared y alfombra. */
  mueble(dormitorio, 2.7, 4.7, 1.3, 0xfffaf6, -6.7, 2.35, -4.35, 0.2);
  mueble(dormitorio, 0.05, 4.2, 0.04, 0xead7df, -6.7, 2.35, -3.69, 0.02, 0);
  [-6.95, -6.45].forEach((x) => bola(dormitorio, 0.09, 0.09, 0.07, 0xf589b8, x, 2.4, -3.68, 0.02));
  mueble(dormitorio, 1.9, 1.0, 1.1, 0xc9a7ff, 6.9, 0.5, -4.0, 0.16);
  mueble(dormitorio, 2.0, 0.26, 1.2, 0xb48cf2, 6.9, 1.1, -4.0, 0.1);
  bola(dormitorio, 0.42, 0.4, 0.36, 0xffd9e6, 6.6, 1.6, -4.0);
  bola(dormitorio, 0.3, 0.3, 0.28, 0xffd9e6, 6.6, 2.15, -4.0);
  [[6.38, 2.4], [6.82, 2.4]].forEach(([x, y]) => bola(dormitorio, 0.12, 0.12, 0.08, 0xffb3cd, x, y, -4.0, 0.02));
  const estrella = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, radio = i % 2 ? 0.14 : 0.32;
    if (i === 0) estrella.moveTo(Math.cos(a) * radio, -Math.sin(a) * radio); else estrella.lineTo(Math.cos(a) * radio, -Math.sin(a) * radio);
  }
  estrella.closePath();
  const geoEstrella = new THREE.ShapeGeometry(estrella);
  const matEstrellas = new THREE.MeshBasicMaterial({ color: 0xffe9a3 });
  [[-4.1, 5.6, 1], [-2.6, 6.2, 0.7], [-0.9, 5.7, 0.85], [0.9, 6.25, 0.6], [-5.2, 6.4, 0.55]].forEach(([x, y, s]) => {
    const e = new THREE.Mesh(geoEstrella, matEstrellas);
    e.position.set(x, y, -5.05);
    e.scale.setScalar(s);
    dormitorio.add(e);
  });
  const alfombraDormitorio = disco(dormitorio, 1, pintura(0xe3d3fb), 2.2, 0.012, 0.3, true);
  alfombraDormitorio.scale.set(2.3, 1.2, 1);

  /* ---------- Gimnasio (fuera de la casa) ---------- */

  const gimnasio = nuevoGrupo(CUARTOS[5].x);
  cascaron(gimnasio,
    texturaDe(64, 64, (g) => {
      g.fillStyle = '#dff3ea'; g.fillRect(0, 0, 64, 64);
      g.fillStyle = '#cdebdd'; g.fillRect(0, 0, 32, 32); g.fillRect(32, 32, 32, 32);
    }, 6, 10),
    texturaDe(64, 64, (g) => {
      g.fillStyle = '#e8ecfb'; g.fillRect(0, 0, 64, 64);
      g.fillStyle = '#f589b8'; g.fillRect(0, 50, 64, 3);
      g.fillStyle = '#ffd9e6'; g.fillRect(0, 54, 64, 2);
    }, 1, 6),
    0xfffaf6);

  /* Espejo grande y cartel de ánimo. */
  mueble(gimnasio, 7.4, 3.5, 0.14, 0xfffaf6, 2.6, 3.9, -5.1, 0.2);
  const espejo = new THREE.Mesh(new THREE.PlaneGeometry(7.0, 3.1), plano(0xdff2ff));
  espejo.position.set(2.6, 3.9, -5.02);
  gimnasio.add(espejo);
  [[0.6, 0.5], [1.3, 0.25]].forEach(([dx, ancho]) => {
    const brillo = new THREE.Mesh(new THREE.PlaneGeometry(ancho, 3.6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 }));
    brillo.position.set(dx, 3.9, -5.01);
    brillo.rotation.z = -0.5;
    gimnasio.add(brillo);
  });
  mueble(gimnasio, 2.5, 3.1, 0.12, 0xfffaf6, -6.6, 4.2, -5.1, 0.12);
  const cartel = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.8), new THREE.MeshBasicMaterial({
    map: (() => {
      const t = texturaDe(220, 280, (g) => {
        g.fillStyle = '#fff0f6'; g.fillRect(0, 0, 220, 280);
        g.fillStyle = '#ffd43b';
        g.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = -Math.PI / 2 + (i * Math.PI) / 5, radio = i % 2 ? 26 : 60;
          g.lineTo(110 + Math.cos(a) * radio, 95 + Math.sin(a) * radio);
        }
        g.closePath(); g.fill();
        g.lineWidth = 6; g.strokeStyle = '#3d2229'; g.lineJoin = 'round'; g.stroke();
        g.fillStyle = '#e2588f'; g.textAlign = 'center';
        g.font = '800 44px "Fredoka", "Segoe UI", sans-serif'; g.fillText('¡Tú', 110, 205);
        g.fillText('puedes!', 110, 252);
      }, 1, 1);
      return t;
    })()
  }));
  cartel.position.set(-6.6, 4.2, -5.03);
  gimnasio.add(cartel);

  /* Trotadora, a lo largo: el tablero queda a la derecha y ella corre mirando hacia ahí. */
  const trotadora = new THREE.Group();
  trotadora.position.set(-2.9, 0, -2.5);
  gimnasio.add(trotadora);
  mueble(trotadora, 3.7, 0.3, 1.6, 0xd9d3e6, 0, 0.19, 0, 0.12);
  const texturaCinta = texturaDe(64, 16, (g) => {
    g.fillStyle = '#5c4a5a'; g.fillRect(0, 0, 64, 16);
    g.fillStyle = '#7a6677'; g.fillRect(0, 0, 8, 16); g.fillRect(32, 0, 8, 16);
  }, 3, 1);
  const cinta = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.15), pintura(0xffffff, { map: texturaCinta }));
  cinta.rotation.x = -Math.PI / 2;
  cinta.position.set(-0.1, 0.345, 0);
  cinta.receiveShadow = true;
  trotadora.add(cinta);
  [-0.72, 0.72].forEach((z) => mueble(trotadora, 3.7, 0.14, 0.16, 0xff9cc4, 0, 0.38, z, 0.06, 0.02));
  [-0.62, 0.62].forEach((z) => {
    const poste = cilindro(trotadora, 0.07, 0.07, 2.3, 0xfffaf6, 1.72, 1.45, z, 0.02);
    poste.rotation.z = 0.16;
  });
  const tablero = mueble(trotadora, 0.3, 0.8, 1.56, 0xf589b8, 1.5, 2.72, 0, 0.12);
  tablero.rotation.z = 0.5;
  const pantallaTablero = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 1.0), plano(0xdffcf0));
  pantallaTablero.position.set(1.33, 2.8, 0);
  pantallaTablero.rotation.set(0, -Math.PI / 2, 0);
  pantallaTablero.rotation.z = 0;
  trotadora.add(pantallaTablero);
  const baranda = cilindro(trotadora, 0.05, 0.05, 1.5, 0xfffaf6, 0.85, 2.0, -0.66, 0.015);
  baranda.rotation.z = Math.PI / 2 - 0.25;
  const zonaTrotadora = new THREE.Mesh(new THREE.BoxGeometry(3.8, 2.9, 1.7), new THREE.MeshBasicMaterial({ visible: false }));
  zonaTrotadora.position.set(0, 1.45, 0);
  trotadora.add(zonaTrotadora);

  /* Bebedero con botellón. */
  const bebedero = new THREE.Group();
  bebedero.position.set(5.2, 0, -4.0);
  gimnasio.add(bebedero);
  mueble(bebedero, 1.0, 2.0, 0.9, 0xfffaf6, 0, 1.0, 0, 0.14);
  mueble(bebedero, 0.8, 0.7, 0.06, 0xdff2ff, 0, 1.45, 0.45, 0.06, 0);
  cilindro(bebedero, 0.06, 0.06, 0.16, 0x7fc4ff, -0.2, 1.42, 0.52, 0.015);
  cilindro(bebedero, 0.06, 0.06, 0.16, 0xff8fb5, 0.2, 1.42, 0.52, 0.015);
  mueble(bebedero, 0.8, 0.08, 0.3, 0xd9dde3, 0, 1.05, 0.52, 0.03, 0.015);
  cilindro(bebedero, 0.16, 0.3, 0.2, 0x9fd8ff, 0, 2.1, 0, 0.02);
  const botellon = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.85, 28), pintura(0x9fd8ff, { transparent: true, opacity: 0.75 }));
  botellon.position.set(0, 2.62, 0);
  bebedero.add(botellon);
  const tapaBotellon = new THREE.Mesh(elipsoide(0.36, 0.14, 0.36, 24, 10), pintura(0x9fd8ff, { transparent: true, opacity: 0.75 }));
  tapaBotellon.position.set(0, 3.05, 0);
  bebedero.add(tapaBotellon);
  [[0, 0.36, 3.04]].forEach(() => {
    const aro = new THREE.Mesh(new THREE.TorusGeometry(0.365, 0.018, 6, 40), new THREE.MeshBasicMaterial({ color: 0x3d2229 }));
    aro.rotation.x = Math.PI / 2;
    aro.position.y = 2.2;
    bebedero.add(aro);
  });

  /* Colchoneta con pesitas y pelota de ejercicio. */
  const pesas = new THREE.Group();
  pesas.position.set(1.7, 0, -3.3);
  gimnasio.add(pesas);
  mueble(pesas, 2.7, 0.1, 1.3, 0xc9a7ff, 0, 0.05, 0, 0.05);
  /* Las dos pesitas van en su propio grupo: se esconden mientras ella las levanta. */
  const mancuernas = new THREE.Group();
  pesas.add(mancuernas);
  [[-0.6, 0xff86b6], [0.6, 0x7ed6b4]].forEach(([x, color]) => {
    const barra = cilindro(mancuernas, 0.05, 0.05, 0.6, 0xd9dde3, x, 0.32, 0.1, 0.015);
    barra.rotation.z = Math.PI / 2;
    [-0.3, 0.3].forEach((dx) => {
      const disco2 = cilindro(mancuernas, 0.22, 0.22, 0.16, color, x + dx, 0.32, 0.1, 0.02);
      disco2.rotation.z = Math.PI / 2;
    });
  });
  const zonaPesas = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.0, 1.4), new THREE.MeshBasicMaterial({ visible: false }));
  zonaPesas.position.set(0, 0.5, 0);
  pesas.add(zonaPesas);
  bola(gimnasio, 0.85, 0.85, 0.85, 0xffc4d8, 7.3, 0.85, -3.5);
  const alfombraGimnasio = disco(gimnasio, 1, pintura(0xcfe6fb), 1.0, 0.012, 0.5, true);
  alfombraGimnasio.scale.set(2.6, 1.0, 1);

  /* ---------- Playa (fuera de la casa) ---------- */

  const playa = nuevoGrupo(CUARTOS[6].x);
  cascaron(playa,
    texturaDe(128, 128, (g) => {
      g.fillStyle = '#f7e4b8'; g.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 70; i++) {
        g.fillStyle = i % 3 ? '#efd6a0' : '#fff1cf';
        g.beginPath(); g.arc((i * 37) % 128, (i * 71) % 128, 1.6 + (i % 3) * 0.6, 0, 7); g.fill();
      }
    }, 6, 10),
    null);
  const cieloPlaya = new THREE.Mesh(new THREE.PlaneGeometry(ANCHO_CUARTO + 16, 22), new THREE.MeshBasicMaterial({
    map: texturaDe(4, 128, (g) => {
      const d = g.createLinearGradient(0, 0, 0, 128);
      d.addColorStop(0, '#6fc8ff'); d.addColorStop(0.62, '#c9efff'); d.addColorStop(1, '#fff3d6');
      g.fillStyle = d; g.fillRect(0, 0, 4, 128);
    }, 1, 1)
  }));
  cieloPlaya.position.set(0, 9, -15);
  playa.add(cieloPlaya);
  disco(playa, 1.25, plano(0xfff1a8), -5.6, 7.4, -14.9);
  disco(playa, 0.95, plano(0xffe066), -5.6, 7.4, -14.88);
  [[3.5, 7.8, 0.9], [5.0, 8.1, 0.7], [-1.0, 8.6, 0.6]].forEach(([x, y, r]) => {
    const nube = disco(playa, r, plano(0xffffff), x, y, -14.9);
    nube.scale.set(1.9, 0.8, 1);
  });
  /* Mar: agua honda al fondo, agua clara en la orilla, arena mojada y dos líneas de espuma que van y vienen. */
  const mar = new THREE.Mesh(new THREE.PlaneGeometry(ANCHO_CUARTO + 16, 11.4), plano(0x52c1d6));
  mar.rotation.x = -Math.PI / 2;
  mar.position.set(0, 0.02, -9.6);
  playa.add(mar);
  const orilla = new THREE.Mesh(new THREE.PlaneGeometry(ANCHO_CUARTO + 16, 2.2), plano(0x8fe3e6));
  orilla.rotation.x = -Math.PI / 2;
  orilla.position.set(0, 0.025, -5.0);
  playa.add(orilla);
  const arenaMojada = new THREE.Mesh(new THREE.PlaneGeometry(ANCHO_CUARTO, 1.5), pintura(0xe9cf9d));
  arenaMojada.rotation.x = -Math.PI / 2;
  arenaMojada.position.set(0, 0.012, -3.4);
  arenaMojada.receiveShadow = true;
  playa.add(arenaMojada);
  const olas = [0, 1].map((i) => {
    const ola = new THREE.Mesh(new THREE.PlaneGeometry(ANCHO_CUARTO + 16, 0.42),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, depthWrite: false }));
    ola.rotation.x = -Math.PI / 2;
    ola.position.set(0, 0.03 + i * 0.004, -4.0 - i * 1.3);
    playa.add(ola);
    return ola;
  });

  /* Palmera */
  const palmera = new THREE.Group();
  palmera.position.set(-6.6, 0, -2.9);
  playa.add(palmera);
  for (let i = 0; i < 6; i++) {
    const tramo = cilindro(palmera, 0.26 - i * 0.02, 0.3 - i * 0.02, 0.95, i % 2 ? 0xc99a6b : 0xbd8c5c, 0.07 * i * i * 0.5, 0.45 + i * 0.86, 0, 0.022);
    tramo.rotation.z = -0.07 * i;
  }
  const copa = new THREE.Group();
  copa.position.set(0.95, 5.25, 0);
  palmera.add(copa);
  for (let i = 0; i < 7; i++) {
    const giro = new THREE.Group();
    giro.rotation.y = (i / 7) * Math.PI * 2;
    const hoja = bola(giro, 1.45, 0.1, 0.42, i % 2 ? 0x7ecf8a : 0x6dc47c, 1.25, -0.28, 0, 0.022);
    hoja.rotation.z = -0.42;
    copa.add(giro);
  }
  [[-0.2, -0.25, 0.25], [0.25, -0.3, -0.1]].forEach(([x, y, z]) => bola(copa, 0.24, 0.24, 0.24, 0x9a6b45, x, y, z, 0.02));

  /* Sombrilla y toalla: aquí se sienta Hello Kitty (la pone mundo.js). */
  const sombrilla = new THREE.Group();
  sombrilla.position.set(4.6, 0, -3.2);
  playa.add(sombrilla);
  const palo = cilindro(sombrilla, 0.06, 0.06, 4.3, 0xfffaf6, 0.25, 2.15, 0, 0.018);
  palo.rotation.z = -0.1;
  const texturaSombrilla = texturaDe(96, 8, (g) => {
    for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#ff86b6'; g.fillRect(i * 8, 0, 8, 8); }
  }, 1, 1);
  const tela = parte(new THREE.ConeGeometry(2.5, 1.0, 12), pintura(0xffffff, { map: texturaSombrilla }), 0.03);
  tela.position.set(0.48, 4.5, 0);
  tela.rotation.z = -0.1;
  sombrilla.add(tela);
  bola(sombrilla, 0.11, 0.11, 0.11, 0xff86b6, 0.53, 5.08, 0, 0.02);
  const texturaToalla = texturaDe(64, 8, (g) => {
    for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#7fd6e0'; g.fillRect(i * 8, 0, 8, 8); }
  }, 1, 1);
  const toalla = parte(new RoundedBoxGeometry(2.7, 0.06, 1.8, 2, 0.03), pintura(0xffffff, { map: texturaToalla }), 0.02);
  toalla.position.set(4.4, 0.045, -2.35);
  toalla.userData.malla.receiveShadow = true;
  playa.add(toalla);

  /* Castillo de arena con baldecito, pelota y piedras. */
  const ARENA = 0xf0d9a8;
  mueble(playa, 1.7, 0.5, 1.2, ARENA, -3.0, 0.25, -2.9, 0.1, 0.025);
  [[-3.6, -2.9, 0.9], [-2.4, -2.9, 0.9], [-3.0, -3.0, 1.3]].forEach(([x, z, alto]) => {
    cilindro(playa, 0.3, 0.34, alto, ARENA, x, 0.5 + alto / 2, z, 0.025);
    const punta = parte(new THREE.ConeGeometry(0.36, 0.45, 20), pintura(0xe9cf9d), 0.022);
    punta.position.set(x, 0.5 + alto + 0.22, z);
    playa.add(punta);
  });
  cilindro(playa, 0.015, 0.015, 0.5, 0xfffaf6, -3.0, 2.45, -3.0, 0.008);
  mueble(playa, 0.34, 0.2, 0.03, 0xff86b6, -2.82, 2.6, -3.0, 0.02, 0.012);
  cilindro(playa, 0.26, 0.2, 0.42, 0xff86b6, -1.6, 0.21, -2.6, 0.022);
  const texturaPelota = texturaDe(96, 8, (g) => {
    ['#ff86b6', '#ffffff', '#ffd43b', '#ffffff', '#7fd6e0', '#ffffff'].forEach((c, i) => { g.fillStyle = c; g.fillRect(i * 16, 0, 16, 8); });
  }, 1, 1);
  const pelota = parte(new THREE.SphereGeometry(0.5, 28, 18), pintura(0xffffff, { map: texturaPelota }), 0.026);
  pelota.position.set(0.9, 0.5, -3.0);
  pelota.rotation.z = 0.4;
  playa.add(pelota);
  bola(playa, 0.7, 0.42, 0.5, 0xd9d0c4, 8.2, 0.3, -3.3, 0.025);
  bola(playa, 0.42, 0.28, 0.34, 0xc9bfb2, 7.5, 0.2, -2.9, 0.022);

  /* ---------- Columnas entre los ambientes de la casa (siempre visibles) ---------- */

  const divisiones = new THREE.Group();
  escena.add(divisiones);
  for (let i = 1; i < ORDEN_CASA.length; i++) {
    const x = (CUARTOS[ORDEN_CASA[i - 1]].x + CUARTOS[ORDEN_CASA[i]].x) / 2;
    mueble(divisiones, 0.8, 8, 1.4, 0xfff6fa, x, 4, -4.6, 0.25);
    const umbral = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 30), pintura(0xf0dde5));
    umbral.rotation.x = -Math.PI / 2;
    umbral.position.set(x, 0.008, 0);
    umbral.receiveShadow = true;
    divisiones.add(umbral);
  }

  return {
    grupos: [cocina, bano, patio, dormitorio, gimnasio, playa], divisiones,
    refri, puertaRefri, silla, banera, columpio, hamaca,
    cama, bultoManta, cieloVentana, luna, sombraLuna, estrellasVentana, nubeVentana, luzLampara, pantallaLampara,
    trotadora, texturaCinta, bebedero, pesas, mancuernas,
    playa, olas, toalla
  };
}
