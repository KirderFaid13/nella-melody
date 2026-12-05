/* Nella Melody · los textos que cambian: frase del día, comentarios, charlas con Hello Kitty
   y recordatorios. Todos son originales. ✎ Nico: puedes editar, quitar o agregar líneas;
   mientras más haya, más tarda en repetirse una. */

/* Una por día, al entrar a la casa. Con 70 frases no se repite ninguna en más de dos meses. */
export const FRASES_DEL_DIA = [
  'Hoy va a ser un día lindo, ya vas a ver.',
  'Qué bueno que viniste. Te estaba esperando.',
  'Contigo todo es más divertido.',
  'Mi mamá dice que sonreír es gratis. ¡Aprovecha!',
  'Hoy te ves muy linda. Sí, te veo desde aquí.',
  'Si hoy algo sale mal, aquí te espero con un abrazo.',
  'Eres mi persona favorita de todo el mundo.',
  'Hoy desperté pensando en galletas. Y en ti.',
  'Gracias por cuidarme tanto.',
  'Nico me contó un secreto: te quiere un montón.',
  'Un pasito a la vez. Así camino yo y llego a todos lados.',
  'Hoy mereces un postrecito. Yo también, por las dudas.',
  'Cuando vienes, mis orejas se paran solitas.',
  'No tienes que hacerlo todo hoy. Descansar también cuenta.',
  'Eres más fuerte de lo que crees.',
  '¿Ya tomaste agüita? Yo te aviso.',
  'Hoy el cielo está lindo, pero tú más.',
  'Me gusta cuando te ríes. Hazlo más seguido.',
  'Mi flor te manda saludos.',
  'Todo lo que haces con cariño sale bonito.',
  'Si estás cansada, ven: aquí no hay apuro.',
  'Hoy soñé que comíamos pastel de almendras juntas.',
  'Estoy orgullosa de ti. Mucho, mucho.',
  'Nico dice que eres su princesa. Yo digo que es verdad.',
  'Las cosas buenas llegan despacito, como yo cuando salto.',
  'Guardé un abrazo para ti. Es este.',
  'Hoy puedes con todo. Y si no, mañana seguimos.',
  'Tu sonrisa me pone contenta todo el día.',
  'Mi mamá dice que la gente buena se nota. A ti se te nota.',
  'Qué lindo es que existas.',
  'Hoy quiero que te pase algo bonito.',
  'Aunque llueva, contigo es día de sol.',
  'No estás sola: me tienes a mí y a tu Nico.',
  'Respira hondo. Otra vez. Eso, muy bien.',
  'Hoy te regalo todas mis notas rosas.',
  'Eres valiente, aunque a veces no te des cuenta.',
  'Me encanta cuando me cuentas tu día. Bueno, cuando vienes.',
  'Si tuvieras orejas como las mías, serían las más lindas.',
  'Hoy toca portarse bien contigo misma.',
  'Lo estás haciendo muy bien. De verdad.',
  'Alguien piensa en ti ahora mismo. Pista: empieza con N.',
  'Cada día que vienes es mi día favorito.',
  'Come rico, duerme bien y ríete mucho. Órdenes de My Melody.',
  'Tienes un corazón enorme. Casi tan grande como mi capucha.',
  'Hoy no hace falta ser perfecta. Con ser tú alcanza.',
  'Kuromi dice que eres genial. Bueno, lo anotó en su libreta.',
  'Las flores crecen con agua. Yo crezco con tus mimos.',
  'Si hoy fue difícil, ya pasó. Ven, siéntate conmigo.',
  'Me gusta este ratito contigo.',
  'Eres la razón de que este mundito exista.',
  'Hoy te mando suerte en todo lo que hagas.',
  'Nunca dejes de ser tan dulce.',
  'Mi mamá dice que quien cuida, también merece que la cuiden.',
  'Te guardo el mejor lugar de la sala: a mi lado.',
  'Eres como el pastel de almendras: mi favorita.',
  'Hoy prometo no marearme en el columpio. Bueno, voy a intentarlo.',
  'Qué suerte tiene Nico de tenerte.',
  'Brillas más que las estrellitas de mi cuarto.',
  'Si te equivocas, no pasa nada. Yo me equivoco de puerta siempre.',
  'Hoy es un buen día para empezar algo lindo.',
  'Gracias por volver. Siempre vuelves.',
  'Tu voz debe ser muy linda. Aquí la imagino.',
  'Eres mi amiga más querida.',
  'Vamos despacito, que así se disfruta más.',
  'Hoy tengo ganas de darte muchos corazones.',
  'No cambies nunca esa forma de querer.',
  'Si necesitas un descanso, mi camita es grande.',
  'Hello Kitty preguntó por ti. Le dije que eres la mejor.',
  'Hoy desayuné alegría. Te convido.',
  'Pase lo que pase, aquí voy a estar.'
];

/* Cositas que dice sola cada tanto, según dónde esté. */
export const COMENTARIOS = {
  sala: ['Qué linda está la sala hoy.', 'Me gusta mirar por la ventana.', '¿Jugamos a algo?', 'La la la…', 'Ese pastel de la mesita es de adorno… creo.'],
  cocina: ['Aquí huele rico.', '¿Qué habrá en el refri?', 'Mi mamá cocina delicioso.', 'Me gustan las galletas con forma de corazón.'],
  bano: ['Me gusta el patito de goma.', 'Las burbujas hacen cosquillas.', '¡Qué brillante está todo!'],
  patio: ['Qué rico el solcito.', '¿Kuromi andará por ahí?', 'Me gusta el olor del pasto.', 'El columpio me llama…'],
  dormitorio: ['Mi camita es la más cómoda.', 'Me gustan las estrellitas de la pared.', 'Aquí duermo calentita.', 'Mi osito cuida el baúl.'],
  gimnasio: ['¡A mover las orejas!', 'Un, dos, un, dos…', 'Hacer ejercicio da sed.', '¡Hoy me siento fuerte!'],
  playa: ['¡Qué linda la playa!', 'La arena me hace cosquillas en los pies.', 'Escucha las olas…', 'Quiero juntar conchitas.', 'El mar está fresquito.']
};

/* Bostezos y avisos de sueño. */
export const FRASES_DE_SUENO = ['Aaah… tengo sueñito.', 'Se me cierran los ojitos…', '¿Me llevas a mi camita?', 'Qué sueño me dio…'];

/* Charlas con Hello Kitty en la playa. 'm' habla My Melody y 'k' Hello Kitty. */
export const CHARLAS_KITTY = [
  [['m', '¡Hola, Kitty! ¡Qué sorpresa!'], ['k', '¡Hola, Melody! Vine a tomar solcito.'], ['m', '¿Puedo sentarme contigo?'], ['k', '¡Claro! Las amigas comparten la sombrilla.']],
  [['k', '¿Ya probaste el agua? Está fresquita.'], ['m', 'Me da un poquito de miedo mojarme las orejas.'], ['k', 'Te presto mi flotador la próxima vez.'], ['m', '¡Gracias, Kitty!']],
  [['m', 'Kitty, ¿qué trajiste de merienda?'], ['k', 'Pastel de manzana. Lo hizo mi mamá.'], ['m', 'Mi mamá dice que lo rico se comparte.'], ['k', 'Entonces la mitad es para ti.']],
  [['k', 'Encontré una conchita con forma de corazón.'], ['m', '¡Qué linda! Yo estoy juntando conchitas.'], ['k', 'Dicen que si la escuchas, suena el mar.'], ['m', 'Yo escucho… ¡es verdad!']],
  [['m', '¿Sabes? Tengo una amiga que me cuida todos los días.'], ['k', 'Qué suerte. Se nota que te quiere mucho.'], ['m', 'Sí. Y yo a ella.'], ['k', 'Mándale saludos de mi parte.']],
  [['k', 'Mi hermana Mimmy quería venir, pero se quedó dormida.'], ['m', 'A mí también me gusta dormir la siesta.'], ['k', 'Con el ruido de las olas se duerme rico.'], ['m', 'Aaah… no me des ideas.']],
  [['m', 'Kitty, ¿me enseñas a hacer un castillo de arena?'], ['k', 'Primero mojas la arena. Después, mucha paciencia.'], ['m', 'Paciencia tengo. Lo que no tengo es puntería.'], ['k', 'Ji, ji. Te ayudo.']],
  [['k', '¿Viste a Kuromi por tu casa?'], ['m', 'Sí, espía por la cerca del patio.'], ['k', 'Invítala a la playa. Capaz se le pasa lo gruñona.'], ['m', '¡Buena idea! Le traigo rakkyo.']],
  [['m', 'Hoy corrí en la trotadora del gimnasio.'], ['k', '¡Qué deportista! Yo prefiero pasear en bici.'], ['m', 'Después me dio mucha sed.'], ['k', 'Siempre hay que tomar agüita, Melody.']],
  [['k', 'Qué lindo moño el de tu capucha.'], ['m', 'Es una flor. El tuyo también es precioso.'], ['k', 'Gracias. Es mi favorito.'], ['m', 'Somos las más coquetas de la playa.']]
];

/* Recordatorios de las 10:30 pm, cuando pasa un día sin que entre. Va uno distinto cada día. */
export const RECORDATORIOS = [
  { titulo: 'My Melody te extraña 🎀', texto: 'Hoy no te vi… ¿vienes a darme las buenas noches?' },
  { titulo: '¿Un ratito conmigo? 💗', texto: 'Te guardé un abrazo todo el día. Ven a buscarlo.' },
  { titulo: 'Tengo sueñito… 🌙', texto: '¿Me llevas a mi camita antes de dormir?' },
  { titulo: 'My Melody pregunta por ti 🎀', texto: 'Las flores y yo te estuvimos esperando.' },
  { titulo: 'Toc, toc… 💗', texto: 'Soy yo, My Melody. ¿Pasas un momentito a saludarme?' },
  { titulo: 'Buenas noches 🌙', texto: 'No me quiero dormir sin verte. ¿Vienes?' },
  { titulo: 'My Melody te extraña 🎀', texto: 'Tengo un deseo nuevo y te lo quiero contar.' },
  { titulo: 'Un mimo antes de dormir 💗', texto: 'Hoy me faltaron tus caricias. ¿Me das una?' },
  { titulo: '¿Todo bien? 🎀', texto: 'Espero que hayas tenido un día lindo. Aquí te espero.' },
  { titulo: 'Me rugió la pancita 🍓', texto: '¿Vienes a darme algo rico antes de dormir?' },
  { titulo: 'My Melody te manda corazones 💗', texto: 'Solo quería recordarte que te quiero mucho.' },
  { titulo: 'La luna ya salió 🌙', texto: 'Ven a verla conmigo desde la ventana de mi cuarto.' }
];
