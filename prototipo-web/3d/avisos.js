/* Nella Melody · recordatorios de la noche (solo existen en el APK; en el navegador no hacen nada).

   Regla: si un día no entra al juego, esa noche a las 10:30 pm llega un solo aviso de My Melody.
   Cómo se logra sin internet: cada vez que el juego se abre o vuelve a primer plano, se borran
   los avisos pendientes y se programan de nuevo a partir de MAÑANA. Así, el día que entra no
   recibe nada, y cada día que falta recibe exactamente uno. Después de 14 días sin entrar ya no
   llegan más (para no cansar).

   Se habla con el plugin @capacitor/local-notifications por el puente nativo de Capacitor
   (Capacitor.nativePromise), porque el juego no usa empaquetador. No pide alarmas exactas:
   Android puede entregar el aviso unos minutos después de la hora, y está bien. */
import { RECORDATORIOS } from './frases.js?v=1';

const CLAVE = 'nella-avisos';
const HORA = 22, MINUTO = 30;
const DIAS = 14;
const CANAL = 'recordatorios';
const PRIMER_ID = 7100, ID_PRUEBA = 7199;
const DIAS_PARA_VOLVER_A_PREGUNTAR = 5, VECES_QUE_PREGUNTA = 2;

function hoy() {
  const d = new Date();
  return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000);
}

export function crearAvisos(ctx) {
  const silencioso = ctx.silencioso || (() => false);
  const cap = window.Capacitor;
  const nativo = !!(cap && typeof cap.nativePromise === 'function' && typeof cap.getPlatform === 'function' && cap.getPlatform() === 'android');
  const llamar = (metodo, opciones) => (nativo
    ? cap.nativePromise('LocalNotifications', metodo, opciones || {})
    : Promise.reject(new Error('sin notificaciones')));

  /* ---------- Lo que eligió (se guarda) ---------- */

  function cargar() {
    /* activo: true quiere avisos · false no quiere · null todavía no eligió. */
    const base = { version: 1, activo: null, preguntado: null, veces: 0 };
    let d = null;
    try { d = JSON.parse(localStorage.getItem(CLAVE) || 'null'); } catch (err) { d = null; }
    if (!d || typeof d !== 'object' || d.version !== 1) return base;
    if (d.activo === true || d.activo === false) base.activo = d.activo;
    if (d.preguntado !== null && Number.isFinite(Number(d.preguntado))) base.preguntado = Math.floor(Number(d.preguntado));
    const v = Math.floor(Number(d.veces));
    if (Number.isFinite(v) && v >= 0) base.veces = Math.min(99, v);
    return base;
  }
  const datos = cargar();
  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch (err) { /* sin almacenamiento */ }
  }

  let permiso = 'desconocido';   /* granted · denied · prompt… */
  let ultimoError = '';

  /* ---------- Programar ---------- */

  const idsDeRecordatorios = () => Array.from({ length: DIAS }, (x, i) => ({ id: PRIMER_ID + i }));

  async function cancelar() {
    if (!nativo) return;
    try { await llamar('cancel', { notifications: idsDeRecordatorios() }); } catch (err) { ultimoError = String(err && err.message || err); }
  }

  function crearCanal() {
    return llamar('createChannel', {
      id: CANAL, name: 'Recordatorios de My Melody',
      description: 'Un aviso en la noche si un día no entras al juego',
      importance: 3, visibility: 1, vibration: true
    });
  }

  /* Borra lo pendiente y programa un aviso por noche, empezando mañana. */
  async function programar() {
    if (!nativo || datos.activo !== true) return false;
    try {
      const estado = await llamar('checkPermissions');
      permiso = estado && estado.display || 'desconocido';
      pintarBoton();
      if (permiso !== 'granted') return false;
      await crearCanal();
      await llamar('cancel', { notifications: idsDeRecordatorios() });
      const ahora = new Date(), dia = hoy(), lista = [];
      for (let i = 1; i <= DIAS; i++) {
        const cuando = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate() + i, HORA, MINUTO, 0, 0);
        const r = RECORDATORIOS[(dia + i) % RECORDATORIOS.length];
        lista.push({
          id: PRIMER_ID + i - 1, title: r.titulo, body: r.texto, channelId: CANAL,
          smallIcon: 'ic_stat_nella', iconColor: '#FF86B6',
          schedule: { at: cuando.toISOString(), allowWhileIdle: true }
        });
      }
      await llamar('schedule', { notifications: lista });
      ultimoError = '';
      return true;
    } catch (err) {
      ultimoError = String(err && err.message || err);
      return false;
    }
  }

  /* Pide el permiso de Android (13 o más nuevo muestra su ventanita) y programa. */
  async function activar() {
    datos.activo = true;
    guardar();
    if (!nativo) { pintarBoton(); return false; }
    try {
      const estado = await llamar('requestPermissions');
      permiso = estado && estado.display || 'desconocido';
    } catch (err) { ultimoError = String(err && err.message || err); }
    pintarBoton();
    return programar();
  }
  async function desactivar() {
    datos.activo = false;
    guardar();
    pintarBoton();
    await cancelar();
  }

  /* ---------- Tarjeta para preguntar (una vez, en un momento tranquilo) ---------- */

  const marco = document.getElementById('marco');
  const tarjeta = document.createElement('div');
  tarjeta.id = 'pedir-avisos';
  tarjeta.className = 'capa modal';
  tarjeta.dataset.propio = '1';
  tarjeta.innerHTML =
    '<div class="panel panel-avisos">' +
      '<h2>¿Te aviso en la noche?</h2>' +
      '<p>Si un día no vienes a verme, te mando un mensajito a las 10:30 de la noche. Solo uno por día.</p>' +
      '<div class="botones">' +
        '<button class="boton-ui secundario" type="button" data-no>Ahora no</button>' +
        '<button class="boton-ui" type="button" data-si>Sí, avísame</button>' +
      '</div>' +
    '</div>';
  if (marco) marco.appendChild(tarjeta);
  const cerrarTarjeta = () => tarjeta.classList.remove('visible');
  tarjeta.querySelector('[data-si]').addEventListener('click', () => {
    cerrarTarjeta();
    activar().then((ok) => { if (ctx.decir) ctx.decir(ok ? '¡Listo! Te aviso si te extraño' : 'Puedes activarlo después en Opciones'); });
  });
  tarjeta.querySelector('[data-no]').addEventListener('click', cerrarTarjeta);

  let preguntaEn = 0;
  function preguntar() {
    preguntaEn = 0;
    if (!nativo || silencioso() || datos.activo !== null || !marco || !marco.classList.contains('en-casa')) return;
    if (marco.classList.contains('en-final') || marco.classList.contains('durmiendo') || document.querySelector('.capa.visible')) return;
    datos.preguntado = hoy();
    datos.veces++;
    guardar();
    tarjeta.classList.add('visible');
  }

  /* Al entrar a la casa: si todavía no eligió, se lo pregunta un ratito después del saludo. */
  function alEntrar() {
    if (!nativo || silencioso() || datos.activo !== null || preguntaEn) return;
    if (datos.veces >= VECES_QUE_PREGUNTA) return;
    if (datos.preguntado !== null && hoy() - datos.preguntado < DIAS_PARA_VOLVER_A_PREGUNTAR) return;
    preguntaEn = setTimeout(preguntar, 16000);
  }

  /* ---------- Opciones ---------- */

  const fila = document.getElementById('fila-avisos');
  const boton = document.getElementById('btn-avisos');
  function pintarBoton() {
    if (!boton) return;
    boton.textContent = datos.activo !== true ? 'Apagado' : permiso === 'denied' ? 'Sin permiso' : 'Encendido';
    boton.classList.toggle('secundario', datos.activo !== true);
  }
  if (fila) fila.hidden = !nativo;
  if (boton) boton.addEventListener('click', () => { if (datos.activo === true) desactivar(); else activar(); });
  pintarBoton();

  /* Para probar (fila de pruebas): manda un aviso de verdad en unos segundos. */
  async function probar(segundos) {
    if (!nativo) return 'Solo funciona en el APK.';
    try {
      const estado = await llamar('requestPermissions');
      permiso = estado && estado.display || 'desconocido';
      if (permiso !== 'granted') return 'Sin permiso de notificaciones: ' + permiso;
      await crearCanal();
      const r = RECORDATORIOS[hoy() % RECORDATORIOS.length];
      await llamar('schedule', { notifications: [{
        id: ID_PRUEBA, title: r.titulo, body: r.texto, channelId: CANAL, smallIcon: 'ic_stat_nella', iconColor: '#FF86B6',
        schedule: { at: new Date(Date.now() + (segundos || 8) * 1000).toISOString(), allowWhileIdle: true }
      }] });
      return 'Aviso en ' + (segundos || 8) + ' segundos. Sal del juego para verlo.';
    } catch (err) { return 'Error: ' + String(err && err.message || err); }
  }
  async function pendientes() {
    if (!nativo) return [];
    try { const r = await llamar('getPending'); return r && r.notifications || []; } catch (err) { return []; }
  }
  const botonProbar = document.getElementById('btn-probar-aviso');
  if (botonProbar) botonProbar.addEventListener('click', async () => {
    botonProbar.textContent = 'Programando…';
    const texto = await probar(8);
    const lista = await pendientes();
    botonProbar.textContent = texto + ' (pendientes: ' + lista.length + ')';
  });

  /* Cada vez que el juego se abre o vuelve a primer plano, corre los avisos a partir de mañana. */
  document.addEventListener('visibilitychange', () => { if (!document.hidden) programar(); });
  programar();

  return {
    alEntrar, activar, desactivar, programar, probar, pendientes,
    disponible: () => nativo,
    interno: () => ({ nativo, activo: datos.activo, permiso, veces: datos.veces, error: ultimoError })
  };
}
