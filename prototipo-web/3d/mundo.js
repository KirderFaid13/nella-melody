/* Nella Melody · fuera de la casa: la playa y el gimnasio.
   Playa: Hello Kitty sentada bajo la sombrilla (se toca para charlar), tres conchitas por día
   para juntar, huellas que quedan en la arena y olas que van y vienen.
   Gimnasio: la cinta de la trotadora, que corre cuando My Melody trota.
   Lo que hace My Melody (trotar, tener sed) vive en escena3d.js; el sonido del mar también. */
import * as THREE from 'three';
import { CHARLAS_KITTY } from './frases.js?v=1';

const CLAVE = 'nella-mundo';
const PREMIO_KITTY = 3;
const SEGUNDOS_POR_LINEA = 2.9;

function hoy() {
  const ahora = new Date();
  return Math.floor((ahora.getTime() - ahora.getTimezoneOffset() * 60000) / 86400000);
}

export function crearMundo(ctx) {
  const { pintura, parte, elipsoide, marco, lienzo, camara, prepararProyeccion, playa, olas, texturaCinta,
    tocar, decir, feliz, chispa, texturaBrillo, ganar, avisar } = ctx;
  const silencioso = ctx.silencioso || (() => false);
  const T = THREE;

  /* ---------- Datos guardados ---------- */

  function cargar() {
    const base = { version: 1, diaConchas: null, conchas: 0, charlas: 0, diaKitty: null };
    let d = null;
    try { d = JSON.parse(localStorage.getItem(CLAVE) || 'null'); } catch (err) { d = null; }
    if (!d || typeof d !== 'object' || d.version !== 1) return base;
    const entero = (v, minimo, maximo) => { const n = Math.floor(Number(v)); return Number.isFinite(n) ? Math.max(minimo, Math.min(maximo, n)) : minimo; };
    base.conchas = entero(d.conchas, 0, 7);
    base.charlas = entero(d.charlas, 0, 1e6);
    if (d.diaConchas !== null && Number.isFinite(Number(d.diaConchas))) base.diaConchas = Math.floor(Number(d.diaConchas));
    if (d.diaKitty !== null && Number.isFinite(Number(d.diaKitty))) base.diaKitty = Math.floor(Number(d.diaKitty));
    return base;
  }
  let datos = cargar();
  function guardar() {
    if (silencioso()) return;
    try { localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch (err) { /* sin almacenamiento */ }
  }
  /* Cada día vuelven a aparecer las tres conchitas. */
  function ponerAlDia() {
    if (datos.diaConchas !== hoy()) { datos.diaConchas = hoy(); datos.conchas = 0; guardar(); verConchas(); }
  }

  /* ---------- Hello Kitty ---------- */

  const BLANCO = 0xffffff, ROJO = 0xe8334f, AZUL = 0x6fa8ea, NEGRO = 0x2b2530;
  const kitty = new T.Group();
  kitty.position.set(4.45, 0.08, -2.35);
  kitty.rotation.y = -0.3;
  playa.add(kitty);
  const cuerpoK = parte(elipsoide(0.5, 0.5, 0.42, 28, 18), pintura(AZUL), 0.026);
  cuerpoK.position.y = 0.5;
  kitty.add(cuerpoK);
  const boton = parte(elipsoide(0.07, 0.07, 0.04, 12, 8), pintura(0xffd43b), 0.012);
  boton.position.set(0.16, 0.68, 0.36);
  kitty.add(boton);
  const brazosK = [-1, 1].map((lado) => {
    const pivote = new T.Group();
    pivote.position.set(lado * 0.44, 0.78, 0.05);
    const brazo = parte(elipsoide(0.15, 0.3, 0.15, 16, 12), pintura(BLANCO), 0.022);
    brazo.position.y = -0.24;
    pivote.add(brazo);
    pivote.rotation.z = lado * 0.5;
    kitty.add(pivote);
    return { pivote, lado };
  });
  [-1, 1].forEach((lado) => {
    const pierna = parte(elipsoide(0.2, 0.17, 0.36, 16, 12), pintura(BLANCO), 0.022);
    pierna.position.set(lado * 0.26, 0.18, 0.5);
    kitty.add(pierna);
  });
  const cabezaK = new T.Group();
  cabezaK.position.y = 1.5;
  kitty.add(cabezaK);
  cabezaK.add(parte(elipsoide(0.92, 0.72, 0.68, 36, 24), pintura(BLANCO), 0.028));
  [-1, 1].forEach((lado) => {
    const geo = new T.CylinderGeometry(0.03, 0.28, 0.44, 24);
    geo.scale(1, 1, 0.55);
    const oreja = parte(geo, pintura(BLANCO), 0.026);
    oreja.position.set(lado * 0.56, 0.62, 0);
    oreja.rotation.z = -lado * 0.42;
    cabezaK.add(oreja);
  });
  /* Su moño rojo, sobre la oreja izquierda de ella (a la derecha de quien mira). */
  const mono = new T.Group();
  mono.position.set(0.56, 0.52, 0.34);
  mono.rotation.z = -0.3;
  [-1, 1].forEach((lado) => {
    const lazo = parte(elipsoide(0.22, 0.15, 0.1, 16, 10), pintura(ROJO), 0.02);
    lazo.position.x = lado * 0.19;
    lazo.rotation.z = lado * 0.3;
    mono.add(lazo);
  });
  const nudo = parte(elipsoide(0.09, 0.09, 0.09, 12, 8), pintura(ROJO), 0.018);
  nudo.position.z = 0.04;
  mono.add(nudo);
  cabezaK.add(mono);
  /* Cara: ojitos negros, nariz amarilla y bigotes. Sin boca, como siempre. */
  const oscuro = new T.MeshBasicMaterial({ color: NEGRO });
  [-1, 1].forEach((lado) => {
    const ojo = new T.Mesh(elipsoide(0.065, 0.095, 0.03, 12, 10), oscuro);
    ojo.position.set(lado * 0.38, -0.04, 0.625);
    cabezaK.add(ojo);
    [0.2, 0, -0.2].forEach((giro, i) => {
      const bigote = new T.Mesh(new T.CylinderGeometry(0.012, 0.012, 0.36, 6), oscuro);
      bigote.position.set(lado * 0.93, -0.02 - i * 0.12, 0.3);
      bigote.rotation.set(0, lado * 0.5, Math.PI / 2 + lado * giro);
      cabezaK.add(bigote);
    });
  });
  const nariz = parte(elipsoide(0.085, 0.058, 0.04, 14, 10), pintura(0xffd43b), 0.012);
  nariz.position.set(0, -0.17, 0.67);
  cabezaK.add(nariz);
  /* Zona de toque invisible, más grande que ella. */
  const zonaKitty = new T.Mesh(new T.BoxGeometry(2.4, 2.9, 1.6), new T.MeshBasicMaterial({ visible: false }));
  zonaKitty.position.y = 1.3;
  kitty.add(zonaKitty);

  const globoKitty = document.getElementById('globo-kitty');
  let charla = null, saludoKittyHasta = 0, tAhora = 0, globoKittyHasta = 0;

  function puntoKitty(alza) {
    prepararProyeccion();
    const v = kitty.localToWorld(new T.Vector3(0, alza === undefined ? 1.5 : alza, 0.3)).project(camara);
    const caja = lienzo.getBoundingClientRect();
    return { x: caja.left + (v.x + 1) / 2 * caja.width, y: caja.top + (1 - v.y) / 2 * caja.height };
  }
  function decirKitty(texto) {
    if (silencioso() || !globoKitty) return;
    globoKitty.textContent = texto;
    globoKitty.classList.add('visible');
    globoKittyHasta = tAhora + SEGUNDOS_POR_LINEA - 0.15;
    tocar(1174.7, 0, 0.07); tocar(1396.9, 0.07, 0.06);
  }
  function callarKitty() { if (globoKitty) globoKitty.classList.remove('visible'); globoKittyHasta = 0; }

  /* Tocarla: saluda con la manito y empieza una charla (una distinta cada vez). */
  function conversar() {
    if (charla) return true;
    charla = { lineas: CHARLAS_KITTY[datos.charlas % CHARLAS_KITTY.length], i: -1, proxima: tAhora + 0.25 };
    saludoKittyHasta = tAhora + 1.4;
    return true;
  }
  function avanzarCharla(t) {
    if (!charla || t < charla.proxima) return;
    charla.i++;
    if (charla.i >= charla.lineas.length) {
      charla = null;
      callarKitty();
      datos.charlas++;
      if (datos.diaKitty !== hoy()) { datos.diaKitty = hoy(); ganar('kitty', PREMIO_KITTY, puntoKitty()); }
      guardar();
      feliz(1.2);
      if (avisar) avisar('kitty');
      return;
    }
    const [quien, texto] = charla.lineas[charla.i];
    if (quien === 'k') { decirKitty(texto); saludoKittyHasta = Math.max(saludoKittyHasta, t + 0.5); }
    else { callarKitty(); decir(texto); }
    charla.proxima = t + SEGUNDOS_POR_LINEA;
  }

  /* ---------- Conchitas ---------- */

  const LUGARES_CONCHAS = [[-4.6, -1.7], [-3.1, 0.2], [2.3, -1.9]];
  const COLORES_CONCHAS = [0xffc4d8, 0xfff6ee, 0xd9c7ff];
  const conchas = LUGARES_CONCHAS.map(([x, z], i) => {
    const g = new T.Group();
    g.position.set(x, 0.07, z);
    g.rotation.y = i * 1.3;
    g.add(parte(elipsoide(0.24, 0.08, 0.2, 18, 10), pintura(COLORES_CONCHAS[i]), 0.02));
    [-0.11, 0, 0.11].forEach((dx) => {
      const surco = new T.Mesh(new T.CylinderGeometry(0.008, 0.008, 0.3, 5), new T.MeshBasicMaterial({ color: 0xe9a9c0 }));
      surco.rotation.x = Math.PI / 2;
      surco.rotation.z = dx * 2.2;
      surco.position.set(dx, 0.075, 0);
      g.add(surco);
    });
    const zona = new T.Mesh(new T.SphereGeometry(0.55, 8, 6), new T.MeshBasicMaterial({ visible: false }));
    g.add(zona);
    playa.add(g);
    return g;
  });
  function verConchas() { conchas.forEach((c, i) => { c.visible = !(datos.conchas & (1 << i)); }); }
  const conchasJuntadas = () => [0, 1, 2].filter((i) => datos.conchas & (1 << i)).length;
  function puntoConcha(i) {
    prepararProyeccion();
    const v = conchas[i].getWorldPosition(new T.Vector3()).project(camara);
    const caja = lienzo.getBoundingClientRect();
    return { x: caja.left + (v.x + 1) / 2 * caja.width, y: caja.top + (1 - v.y) / 2 * caja.height };
  }
  function juntarConcha(i) {
    ponerAlDia();
    if (datos.conchas & (1 << i)) return false;
    const desde = puntoConcha(i);
    datos.conchas |= 1 << i;
    guardar();
    verConchas();
    const v = conchas[i].getWorldPosition(new T.Vector3());
    for (let k = 0; k < 5; k++) chispa(texturaBrillo, v.x + (Math.random() - 0.5) * 0.6, 0.3, v.z, (Math.random() - 0.5) * 1.2, 1.2 + Math.random(), 0.7, 0.35, 2);
    tocar([1318.5, 1568, 2093][conchasJuntadas() - 1] || 2093, 0, 0.12);
    ganar('conchas', 1, desde);
    feliz(1);
    const faltan = 3 - conchasJuntadas();
    decir(faltan === 0 ? '¡Junté las tres conchitas!' : faltan === 1 ? '¡Otra conchita! Falta una' : '¡Una conchita!');
    if (avisar) avisar('concha');
    return true;
  }

  /* ---------- Huellas en la arena ---------- */

  const matHuella = () => new T.MeshBasicMaterial({ color: 0xd3b47c, transparent: true, opacity: 0, depthWrite: false });
  const huellas = [];
  for (let i = 0; i < 16; i++) {
    const h = new T.Mesh(new T.CircleGeometry(0.13, 14), matHuella());
    h.rotation.x = -Math.PI / 2;
    h.visible = false;
    playa.add(h);
    huellas.push({ h, nace: -99 });
  }
  let proximaHuella = 0, proximaRevision = 0;
  /* Deja un par de huellitas donde cayó el saltito. x y z en coordenadas del mundo. */
  function pisarArena(x, z, giro) {
    [-1, 1].forEach((lado) => {
      const hu = huellas[proximaHuella];
      proximaHuella = (proximaHuella + 1) % huellas.length;
      hu.h.position.set(x - playa.position.x + Math.cos(giro) * 0.24 * lado, 0.02, z - Math.sin(giro) * 0.24 * lado + 0.05);
      hu.h.rotation.z = giro;
      hu.h.scale.set(1, 1.5, 1);
      hu.h.visible = true;
      hu.nace = tAhora;
    });
  }

  /* ---------- Cada cuadro ---------- */

  /* enPlaya: la playa está a la vista. cinta: qué tan rápido corre la trotadora (0 quieta). */
  function actualizar(dt, t, enPlaya, cinta) {
    tAhora = t;
    if (t > proximaRevision) { proximaRevision = t + 20; ponerAlDia(); }
    if (cinta) texturaCinta.offset.x = (texturaCinta.offset.x + dt * cinta * 0.55) % 1;
    if (!enPlaya) {
      if (charla) { charla = null; callarKitty(); }
      return;
    }
    olas.forEach((ola, i) => {
      const fase = Math.sin(t * 0.8 + i * 1.9);
      ola.position.z = -4.05 - i * 1.25 + fase * 0.42;
      ola.material.opacity = 0.55 + 0.3 * fase;
    });
    huellas.forEach((hu) => {
      if (!hu.h.visible) return;
      const edad = (t - hu.nace) / 7;
      if (edad >= 1) { hu.h.visible = false; return; }
      hu.h.material.opacity = 0.75 * (1 - edad * edad);
    });
    /* Hello Kitty respira, mueve la cabecita y saluda. */
    cabezaK.rotation.z = 0.05 * Math.sin(t * 1.3);
    cabezaK.rotation.y = 0.12 * Math.sin(t * 0.7);
    cuerpoK.scale.y = 1 + 0.02 * Math.sin(t * 2.2);
    const saluda = t < saludoKittyHasta;
    brazosK.forEach(({ pivote, lado }) => {
      pivote.rotation.z = lado === 1 && saluda ? 2.5 + 0.3 * Math.sin(t * 14) : lado * 0.5;
    });
    avanzarCharla(t);
    if (globoKitty && globoKittyHasta) {
      if (t > globoKittyHasta) callarKitty();
      else {
        const p = puntoKitty(2.7), caja = marco.getBoundingClientRect();
        const ancho = globoKitty.offsetWidth;
        const x = Math.max(ancho / 2 + 8, Math.min(caja.width - ancho / 2 - 8, p.x - caja.left));
        globoKitty.style.left = x + 'px';
        globoKitty.style.top = (p.y - caja.top) + 'px';
      }
    }
  }

  function cortar() { charla = null; callarKitty(); }
  function recargar() { datos = cargar(); charla = null; callarKitty(); ponerAlDia(); verConchas(); }
  /* Para probar: simula que pasó un día (vuelven las conchitas y el premio de Kitty). */
  function pasarUnDia() {
    if (datos.diaConchas !== null) datos.diaConchas--;
    if (datos.diaKitty !== null) datos.diaKitty--;
    ponerAlDia();
    guardar();
  }

  ponerAlDia();
  verConchas();

  return {
    actualizar, pisarArena, conversar, juntarConcha, cortar, recargar, pasarUnDia, puntoKitty, puntoConcha,
    tocables: { kitty, conchas },
    charlando: () => !!charla,
    conchasJuntadas,
    interno: () => ({ conchas: datos.conchas, juntadas: conchasJuntadas(), charlas: datos.charlas, charlando: !!charla })
  };
}
