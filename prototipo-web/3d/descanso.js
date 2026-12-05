/* Nella Melody · sueño, sed y suciedad (lo que se guarda del estado de My Melody).

   Cómo funciona el sueño:
   - 'cansancio' va de 0 (descansada) a 1 (agotada). Sube solo con las horas reales despierta
     (de 0 a 1 en un día entero) y con el ejercicio; baja durmiendo.
   - De noche (de 21:00 a 06:00) siempre tiene sueño si está despierta.
   - Si la acuestas en su cama se duerme. De día es una siesta corta y se despierta sola.
     De noche sigue dormida aunque se cierre el juego: al volver de mañana amanece descansada
     y da un premio una vez por día.
   - Si pasa la noche sin que nadie la acueste, no hay castigo: se durmió solita, pero amanece
     menos descansada.
   Todo usa el reloj del aparato; un reloj que va para atrás no suma nada y los saltos grandes se
   recortan a tres días. La suciedad se guarda aquí para que no se pierda al cerrar el juego. */

const CLAVE = 'nella-estado';
export const HORA_DE_DORMIR = 21;
export const HORA_DE_DESPERTAR = 6;
const HORAS_DESPIERTA = 24;        /* de descansada a agotada sin hacer nada */
const HORAS_DE_SUENO = 6;          /* en la cama, de agotada a descansada (juego cerrado) */
const SEGUNDOS_DE_SIESTA = 18;     /* en la cama y en pantalla, de agotada a descansada */
const SUENO_NOCTURNO = 0.78;
const CANSANCIO_SIN_CAMA = 0.3;    /* como amanece si nadie la acostó */
export const SUENO_PARA_BOSTEZAR = 0.7;

export function crearDescanso(ctx) {
  const silencioso = ctx.silencioso || (() => false);
  /* Para probar otras horas sin tocar el reloj del aparato. */
  let desfase = 0;
  const ahora = () => Date.now() + desfase;
  const fecha = () => new Date(ahora());
  const hora = () => { const d = fecha(); return d.getHours() + d.getMinutes() / 60; };
  const dia = () => { const d = fecha(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
  /* Número de "noche": cambia a las 06:00, cuando termina la noche. */
  const noche = () => { const d = fecha(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000 - HORA_DE_DESPERTAR * 3600000) / 86400000); };
  const esDeNoche = () => { const h = hora(); return h >= HORA_DE_DORMIR || h < HORA_DE_DESPERTAR; };

  function datosNuevos() {
    return { version: 1, cansancio: 0.2, actualizado: ahora(), noche: noche(), acostadaEn: null, bonoDia: null, sed: false, suciedad: 0 };
  }
  function cargar() {
    const base = datosNuevos();
    let d = null;
    try { d = JSON.parse(localStorage.getItem(CLAVE) || 'null'); } catch (err) { d = null; }
    if (!d || typeof d !== 'object' || d.version !== 1) return base;
    const num = (v, minimo, maximo, porDefecto) => { const n = Number(v); return Number.isFinite(n) ? Math.max(minimo, Math.min(maximo, n)) : porDefecto; };
    base.cansancio = num(d.cansancio, 0, 1, base.cansancio);
    base.suciedad = num(d.suciedad, 0, 1, 0);
    base.sed = d.sed === true;
    /* Las fechas guardadas tienen que ser fechas de verdad (de 2020 en adelante) y no del futuro. */
    const sensata = (v) => Number.isFinite(v) && v > 1.57e12 && v <= ahora();
    const a = Number(d.actualizado);
    if (sensata(a)) base.actualizado = a;
    const n = Math.floor(Number(d.noche));
    if (Number.isFinite(n) && n <= noche()) base.noche = n;
    const ac = Number(d.acostadaEn);
    if (d.acostadaEn !== null && sensata(ac)) base.acostadaEn = ac;
    const b = Math.floor(Number(d.bonoDia));
    if (d.bonoDia !== null && Number.isFinite(b) && b <= dia()) base.bonoDia = b;
    return base;
  }
  /* Verdadero la primera vez que corre esta versión (al actualizar desde la 1.0 no había nada guardado). */
  let estrenando = true;
  try { estrenando = localStorage.getItem(CLAVE) === null; } catch (err) { estrenando = true; }
  let datos = cargar();
  function guardar() {
    if (silencioso()) return;
    try { localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch (err) { /* sin almacenamiento */ }
  }

  /* Pone el cansancio al día con el tiempo real que pasó (también con el juego cerrado). */
  function ponerAlDia() {
    const t = ahora();
    const horas = Math.max(0, Math.min(72, (t - datos.actualizado) / 3600000));
    datos.actualizado = t;
    if (datos.acostadaEn !== null) datos.cansancio -= horas / HORAS_DE_SUENO;
    else datos.cansancio += horas / HORAS_DESPIERTA;
    /* Terminó una noche: si nadie la acostó, igual durmió algo por su cuenta. */
    const n = noche();
    if (n !== datos.noche) {
      if (n > datos.noche && datos.acostadaEn === null) datos.cansancio = Math.min(datos.cansancio, CANSANCIO_SIN_CAMA);
      datos.noche = n;
    }
    datos.cansancio = Math.max(0, Math.min(1, datos.cansancio));
  }

  const acostada = () => datos.acostadaEn !== null;
  /* Cuánto sueño tiene ahora, de 0 a 1. */
  function sueno() {
    if (acostada()) return datos.cansancio;
    return Math.max(datos.cansancio, esDeNoche() ? SUENO_NOCTURNO : 0);
  }

  function acostar() {
    ponerAlDia();
    if (!acostada()) datos.acostadaEn = ahora();
    guardar();
  }
  function levantar() {
    ponerAlDia();
    datos.acostadaEn = null;
    guardar();
  }

  /* Al abrir el juego o volver a él. Devuelve qué encontró:
     'duerme' sigue dormida en su cama · 'descansada' amaneció y hay premio ·
     'despierta' amaneció sin premio · 'normal' no estaba acostada. */
  function alAbrir() {
    ponerAlDia();
    if (!acostada()) { guardar(); return 'normal'; }
    const horas = (ahora() - datos.acostadaEn) / 3600000;
    if (esDeNoche() || horas < 1) { guardar(); return 'duerme'; }
    datos.acostadaEn = null;
    datos.cansancio = 0;
    const premio = datos.bonoDia !== dia();
    if (premio) datos.bonoDia = dia();
    guardar();
    return premio ? 'descansada' : 'despierta';
  }

  /* Cada cuadro. enPantalla: está en la cama y a la vista (la siesta rinde más rápido). */
  let relojGuardado = 0;
  function actualizar(dt, enCama) {
    if (enCama && acostada()) datos.cansancio = Math.max(0, datos.cansancio - dt / SEGUNDOS_DE_SIESTA);
    relojGuardado += dt;
    if (relojGuardado > 5) { relojGuardado = 0; ponerAlDia(); guardar(); }
  }
  /* De día, la siesta termina sola cuando ya descansó. De noche sigue hasta la mañana. */
  const siestaTerminada = () => acostada() && !esDeNoche() && datos.cansancio <= 0.02 && ahora() - datos.acostadaEn > 6000;

  function cansar(cuanto) {
    ponerAlDia();
    datos.cansancio = Math.max(0, Math.min(1, datos.cansancio + cuanto));
    guardar();
  }
  /* Dormirse en el piso descansa, pero poquito. */
  function descansarEnElPiso(dt) { datos.cansancio = Math.max(0, datos.cansancio - dt / 90); }

  function fijarSed(si) { if (datos.sed !== !!si) { datos.sed = !!si; guardar(); } }
  function fijarSuciedad(v) {
    const n = Math.round(Math.max(0, Math.min(1, Number(v) || 0)) * 100) / 100;
    if (n !== datos.suciedad) { datos.suciedad = n; guardar(); }
  }

  /* Vuelve a leer lo guardado (después de la prueba del mono loco, que no guarda). */
  function recargar() { desfase = 0; datos = cargar(); ponerAlDia(); }

  /* ----- Para las pruebas ----- */
  function simularHora(h) {
    const d = new Date(Date.now());
    const meta = new Date(d.getFullYear(), d.getMonth(), d.getDate(), Math.floor(h), Math.round((h % 1) * 60)).getTime();
    const avance = meta - Date.now() - desfase;
    /* Nunca va para atrás: si esa hora ya pasó hoy, es la de mañana. */
    desfase += avance >= 0 ? avance : avance + 86400000 * Math.ceil(-avance / 86400000);
    ponerAlDia();
  }
  function avanzarHoras(n) { desfase += n * 3600000; ponerAlDia(); guardar(); }

  ponerAlDia();
  guardar();

  return {
    sueno, acostada, esDeNoche, hora, acostar, levantar, alAbrir, actualizar, siestaTerminada, cansar, descansarEnElPiso,
    sed: () => datos.sed, fijarSed,
    suciedad: () => datos.suciedad, fijarSuciedad,
    energia: () => 1 - sueno(),
    recargar, simularHora, avanzarHoras,
    estrenando: () => estrenando,
    interno: () => ({ cansancio: datos.cansancio, sueno: sueno(), acostada: acostada(), sed: datos.sed, suciedad: datos.suciedad, hora: hora(), noche: esDeNoche() })
  };
}
