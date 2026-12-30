// Calendario de eventos de la asociacion.
export type CategoriaEvento = 'movilización' | 'cultural' | 'institucional' | 'formacion';

export interface Evento {
  id: string;
  titulo: string;
  fecha: string;        // ISO (YYYY-MM-DD)
  hora?: string;        // HH:MM
  horaFin?: string;     // HH:MM (opcional)
  lugar: string;
  descripcion: string;
  categoria: CategoriaEvento;
  /** Ruta del cartel del evento, si lo tiene */
  imagen?: string;
  /** Cartel en alta resolucion para el boton de descarga (si difiere del de la tarjeta) */
  cartel?: string;
  /** Texto largo en HTML para la pagina de detalle del acto */
  detalle?: string;
  /** Precio de entrada en euros (0 = entrada libre). Si falta, no se declara oferta. */
  precio?: number;
  /** Enlace al formulario de inscripcion, si el acto la requiere */
  inscripcion?: string;
  destacado?: boolean;
}

export const EVENTOS: Evento[] = [
  {
    id: 'jornada-hummus-falafel-2027',
    titulo: 'El mejor hummus y falafel de Madrid. Jornada gastronómica palestina.',
    fecha: '2027-01-22',
    hora: '19:00',
    lugar: 'Ateneo La Maliciosa, C/ Peñuelas 12, Madrid',
    descripcion: 'Jornada gastronómica palestina con concurso y entrega de placas al Mejor Hummus 2027 y al Mejor Falafel 2027. Viernes 22 de enero de 2027, 19:00 h, Ateneo La Maliciosa (C/ Peñuelas 12).',
    categoria: 'cultural',
    imagen: '/images/uploads/hummus-falafel-2027.webp',
    cartel: '/images/uploads/hummus-falafel-2027-original.webp',
    inscripcion: 'https://forms.gle/8Znzryj3JtdGD48m9',
    detalle: `
<h2>NUESTRA CULTURA ES NUESTRA IDENTIDAD, Y LA COMPARTIMOS CON ORGULLO</h2>

<p>La tierra, la historia, la gastronomía y las tradiciones forman parte de la identidad de un pueblo. Hoy, incluso nuestra gastronomía es objeto de apropiación: platos como el hummus y el falafel, profundamente arraigados en la tradición palestina, se comercializan en restaurantes sionistas y se presentan como propios, invisibilizando sus orígenes y su historia.</p>

<p>Desde la <em>Comunidad Hispano-Palestina Jerusalén</em> queremos reivindicar y dar visibilidad a nuestro patrimonio gastronómico, compartir nuestras raíces y mantener viva una cultura que forma parte de nuestra historia y nuestra identidad.</p>

<p>Por eso os invitamos a una jornada cultural y gastronómica dedicada a dos de nuestros platos más emblemáticos: el hummus y el falafel.</p>

<p>Celebraremos un concurso y entregaremos las placas al <em>Mejor Hummus 2027</em> y al <em>Mejor Falafel 2027</em>.</p>

<h3>QUEREMOS QUE FORMES PARTE</h3>

<ul>
  <li>👩‍🍳Como cocinero/a, presentando tu elaboración.</li>
  <li>🥄 Como catador/a, degustando y valorando las propuestas. Tiene un precio de 10€.</li>
</ul>

<p>Inscríbete en el formulario e indica cómo quieres participar. ¡Anímate, te esperamos!</p>

<p>📅 Viernes 22 de enero de 2027 a las 19:00 h<br>
📌 Ateneo La Maliciosa (C/ Peñuelas 12)</p>
`,
    precio: 10,
    destacado: true
  },
  {
    id: 'particion-palestina-2026',
    titulo: 'Concentración por el Día de la Partición de Palestina',
    fecha: '2026-11-30',
    hora: '19:00',
    lugar: 'Plaza de Tirso de Molina, Madrid',
    descripcion: 'Concentración por el Día Internacional de Solidaridad con el Pueblo Palestino, en rechazo al plan de partición de 1947 y para exigir justicia, reparación y libertad.',
    categoria: 'movilización',
    imagen: '/images/uploads/particion-palestina-2026.webp',
    cartel: '/images/uploads/particion-palestina-2026.png',
    detalle: `
<p>Con motivo del Día Internacional de Solidaridad con el Pueblo Palestino, convocamos una concentración para denunciar la partición de Palestina y exigir justicia, reparación y libertad para su pueblo.</p>

<p>El 29 de noviembre de 1947, la Asamblea General de la ONU aprobó el plan de partición de Palestina contra la voluntad de la mayoría de su población. El pueblo palestino rechazó entonces la división de su tierra y sigue defendiendo hoy su derecho a decidir su futuro.</p>

<p>Salimos a la calle para exigir el fin del genocidio en Gaza, de la limpieza étnica, de la ocupación y del apartheid. Exigimos a los gobiernos que dejen de armar, financiar y proteger el proyecto colonial que despoja al pueblo palestino de su tierra. Defendemos su derecho a resistir a la ocupación y al colonialismo, el retorno de las personas refugiadas y sus descendientes y la restitución de las tierras y propiedades confiscadas.</p>

<p>Llamamos a todas las personas y colectivos solidarios a sumarse a la concentración y a difundir la convocatoria.</p>

<p><strong>Por el retorno, la autodeterminación y la liberación de Palestina del río al mar.</strong></p>
`,
    precio: 0,
    destacado: true
  },
  {
    id: 'juventud-palestina-ucm-2026',
    titulo: 'La juventud palestina bajo la colonización israelí',
    fecha: '2026-11-18',
    hora: '13:00',
    lugar: 'Salón de Grados, Facultad de Ciencias Políticas y Sociología (UCM), Madrid',
    descripcion: 'Mesa redonda con miembros del Foro de Juventud Palestina sobre la juventud palestina bajo la colonización israelí.',
    categoria: 'cultural',
    imagen: '/images/uploads/juventud-palestina-ucm-2026.webp',
    cartel: '/images/uploads/juventud-palestina-ucm-2026.jpg',
    detalle: `
<p>Mesa redonda con Tala Nasser, Nadeen Odeh, Adam Lahham y Mohammed Zeyad, miembros del Foro de Juventud Palestina.</p>

<p>Organizan BADIL (Resource Center for Palestinian Residency & Refugee Rights) y la Red Universitaria por Palestina (RUxP).</p>
`,
    precio: 0,
    destacado: true
  },
  {
    id: 'encuentro-familias-refugiadas-2026',
    titulo: 'Encuentro con familias refugiadas recién llegadas',
    fecha: '2026-10-25',
    hora: '14:00',
    horaFin: '18:00',
    lugar: 'Ateneo La Maliciosa, Calle Peñuelas 12, Madrid',
    descripcion: 'Bienvenida a las familias palestinas recién llegadas a Madrid: una tarde de encuentro y convivencia con comida, actividades infantiles, henna y otras sorpresas.',
    categoria: 'cultural',
    imagen: '/images/uploads/encuentro-familias-refugiadas.webp',
    cartel: '/images/uploads/cartel-encuentro-familias-refugiadas.png',
    precio: 0,
    detalle: `
<p>Estimadas compañeras y compañeros:</p>

<p>Queremos invitarles el próximo domingo 25 de octubre, de 14:00 a 18:00 horas, al Ateneo La Maliciosa (Calle Peñuelas, 12), para brindar una cálida bienvenida, aunque algo tardía, a las familias palestinas que se han trasladado recientemente a Madrid.</p>

<p>Durante este tiempo hemos mantenido un contacto cercano con ellas, tratando de acompañarlas y hacer que se sientan lo más acogidas y arropadas posible en esta nueva etapa, siendo conscientes de las dificultades que supone comenzar una vida lejos de su hogar.</p>

<p>Por ello, nos gustaría compartir una tarde de encuentro y convivencia, con comida, actividades infantiles, henna y otras sorpresas para disfrutar en comunidad.</p>

<p>Si podéis, traed algunos insumos que pueden ayudar a estas familias en estos primeros momentos:</p>

<ul>
  <li>Ropa de abrigo en buen estado, tanto de adulto como para peques. También ropa de cama.</li>
  <li>Productos de higiene femenina, leche de fórmula, pañales, etc.</li>
  <li>Dispositivos electrónicos en buen estado: portátiles, móviles, baterías externas, etc.</li>
  <li>Juguetes en buen estado.</li>
</ul>

<p>Por supuesto, contamos con que todo lo que traigamos tiene que estar en buen estado y limpio, y es posible que muchas cosas nos las traigamos de vuelta.</p>

<p>Reciban un cordial saludo.</p>
`,
    destacado: true
  },
  {
    id: 'acto-asier-youssef-2026',
    titulo: 'Acto con Asier y Youssef: El genocidio es el crimen, la resistencia, un deber',
    fecha: '2026-11-13',
    hora: '19:00',
    lugar: 'C/ Gran Vía 40, 2A, Madrid',
    descripcion: 'Acto político en solidaridad con Asier y Youssef, compañeros encausados y acusados de terrorismo en la Audiencia Nacional.',
    categoria: 'movilización',
    imagen: '/images/uploads/asier-youssef-2026.webp',
    cartel: '/images/uploads/asier-youssef-2026.jpg',
    precio: 0
  },
  {
    id: 'climbers-for-palestine-2026',
    titulo: 'Climbers for Palestine',
    fecha: '2026-09-25',
    hora: '17:00',
    horaFin: '23:00',
    lugar: 'Sharmwatico Bouldering, C/ de Guadarrama 18, Moralzarzal (Madrid)',
    descripcion: 'Jornada de competición, rifas, documental, concierto y mucho más en apoyo a Palestina. Después del éxito rotundo del apoyo a Palestina en el Mundial de escalada de Alcobendas y de su impacto en las Federaciones nacional e internacional, esta es otra muestra de apoyo del colectivo de la escalada a la causa palestina. Entrada: 10 €.',
    categoria: 'cultural',
    imagen: '/images/uploads/climbers-for-palestine-2026.webp',
    precio: 10,
    destacado: true
  },
  {
    id: 'manifestacion-4-octubre-2026',
    titulo: 'Manifestación 4/10 - El genocidio continua.',
    fecha: '2026-10-04',
    hora: '12:00',
    lugar: 'Glorieta de Carlos V, Madrid',
    descripcion: 'Manifestación en Madrid para denunciar que el genocidio continúa.',
    categoria: 'movilización',
    imagen: '/images/uploads/mani-4-octubre-2026.jpg',
    precio: 0,
    destacado: true
  },
  {
    id: 'becerril-8-2026',
    titulo: 'Manifestación por la absolución de los 8 de Becerril',
    fecha: '2026-10-18',
    hora: '12:00',
    lugar: 'Plaza de la Estación, Collado Villalba (Madrid)',
    descripcion: 'Los 8 de Becerril son ocho represaliados durante la Vuelta Ciclista de 2025. La manifestación, convocada por la Asamblea de Vivienda de Villalba, reclama su absolución y la libertad del pueblo palestino.',
    categoria: 'movilización',
    imagen: '/images/uploads/becerril.jpg',
    precio: 0
  },
];

const hoy = () => new Date(new Date().toISOString().slice(0, 10) + 'T00:00:00');

export function proximosEventos(limite?: number): Evento[] {
  const h = hoy();
  const lista = EVENTOS
    .filter((e) => new Date(e.fecha + 'T23:59:59') >= h)
    .sort((a, b) => a.fecha.localeCompare(b.fecha));
  return typeof limite === 'number' ? lista.slice(0, limite) : lista;
}

/** Fecha local en formato iCalendar para una hora concreta: 20261007T190000 */
function fechaIcs(e: Evento, hora: string): string {
  const d = e.fecha.replace(/-/g, '');
  const [hh, mm] = hora.split(':');
  return d + 'T' + hh.padStart(2, '0') + mm.padStart(2, '0') + '00';
}

/** Suma horas a una hora HH:MM (por defecto los eventos duran 2 h). */
function sumarHoras(hora: string, n: number): string {
  const [hh, mm] = hora.split(':').map(Number);
  return String(Math.min(hh + n, 23)).padStart(2, '0') + ':' + String(mm || 0).padStart(2, '0');
}

/** Hora de inicio y de fin de un evento. */
function horario(e: Evento): { ini: string; fin: string } {
  const ini = e.hora || '12:00';
  return { ini, fin: e.horaFin || sumarHoras(ini, 2) };
}

function escaparIcs(s: string): string {
  return s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

function vevent(e: Evento): string[] {
  const { ini, fin } = horario(e);
  return [
    'BEGIN:VEVENT',
    'UID:' + e.id + '@comunidadpalestina.madrid',
    'DTSTAMP:' + fechaIcs(e, ini) + 'Z',
    'DTSTART;TZID=Europe/Madrid:' + fechaIcs(e, ini),
    'DTEND;TZID=Europe/Madrid:' + fechaIcs(e, fin),
    'SUMMARY:' + escaparIcs(e.titulo),
    'LOCATION:' + escaparIcs(e.lugar),
    'DESCRIPTION:' + escaparIcs(e.descripcion),
    'END:VEVENT'
  ];
}

/** Calendario completo, para suscribirse. */
export function generarIcs(): string {
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AHPJ//Calendario//ES', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Comunidad Hispano Palestina Jerusalén'];
  for (const e of EVENTOS) lines.push(...vevent(e));
  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

/** Un solo evento, para el boton "anadir al calendario" (Apple, Outlook, Android...). */
export function generarIcsEvento(e: Evento): string {
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AHPJ//Calendario//ES', 'CALSCALE:GREGORIAN'];
  lines.push(...vevent(e));
  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

/** Enlace para anadir el evento directamente a Google Calendar. */
export function enlaceGoogleCalendar(e: Evento): string {
  const d = e.fecha.replace(/-/g, '');
  const { ini, fin } = horario(e);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: e.titulo,
    dates: d + 'T' + ini.replace(':', '') + '00/' + d + 'T' + fin.replace(':', '') + '00',
    details: e.descripcion,
    location: e.lugar,
    ctz: 'Europe/Madrid'
  });
  return 'https://calendar.google.com/calendar/render?' + params.toString();
}

export function getEvento(id: string): Evento | undefined {
  return EVENTOS.find((e) => e.id === id);
}

/* ---------------------------------------------------------------------------
   Efemerides
   ---------------------------------------------------------------------------
   Conmemoraciones con dia y mes fijos que se repiten cada anio. No llevan
   cartel, lugar ni hora: se listan como enlaces con su fecha y tienen ficha
   propia con una descripcion larga.
   --------------------------------------------------------------------------- */

export interface Efemeride {
  id: string;
  titulo: string;
  dia: number;      // 1-31
  mes: number;      // 1-12
  /** Anio del acontecimiento conmemorado, si procede */
  anio?: number;
  /** Resumen corto (se usa como meta description) */
  descripcion: string;
  /** Texto alternativo de la imagen */
  altImagen?: string;
  /** Ruta de una imagen opcional (en /public) */
  imagen?: string;
  /** Pie de foto y credito de la imagen */
  creditoImagen?: string;
  /** Cuerpo largo en HTML; si falta se usa `descripcion` */
  contenido?: string;
}

export const EFEMERIDES: Efemeride[] = [
  {
    id: 'tierra',
    titulo: 'Día de la Tierra (Land Day)',
    dia: 30,
    mes: 3,
    anio: 1976,
    descripcion: 'El 30 de marzo de 1976 la población palestina con ciudadanía israelí convocó una huelga general contra la expropiación de miles de hectáreas de tierra en Galilea. El ejército israelí mató a seis personas y dejó más de cien heridas. Desde entonces el Día de la Tierra es el símbolo de la defensa de la tierra y del campesinado palestino, y una fecha central en la lucha contra la colonización.'
  },
  {
    id: 'nakba',
    titulo: 'Aniversario de la Nakba (1948)',
    dia: 15,
    mes: 5,
    anio: 1948,
    descripcion: 'El 15 de mayo de 1948, con la creación del Estado de Israel, comenzó la Nakba («catástrofe»): la expulsión y el desplazamiento forzoso de más de 750.000 personas palestinas y la destrucción de más de 500 pueblos. Cada 15 de mayo exigimos el derecho al retorno de las personas refugiadas palestinas, recogido en la resolución 194 de Naciones Unidas, y denunciamos que la limpieza étnica que empezó entonces no ha terminado.'
  },
  {
    id: 'naksa',
    titulo: 'Aniversario de la Naksa (1967)',
    dia: 5,
    mes: 6,
    anio: 1967,
    descripcion: 'El 5 de junio de 1967, con la ocupación de Cisjordania, Gaza, Jerusalén Este, los Altos del Golán y el Sinaí, comenzó la Naksa («el revés»). Seis días de guerra que completaron el despojo iniciado en 1948 y provocaron una nueva expulsión de cientos de miles de personas palestinas. Conmemoramos esta fecha para recordar que la ocupación de 1967 sigue vigente y que es ilegal según el derecho internacional.'
  },
  {
    id: 'martires-de-al-buraq',
    titulo: 'Ejecución de los tres mártires de Al-Buraq',
    dia: 17,
    mes: 6,
    anio: 1930,
    descripcion: 'El 17 de junio de 1930, las autoridades del Mandato británico ahorcaron en la prisión de Akka a Fouad Hijazi, Atta al-Zeer y Mohammed Khalil Jamjoum, tres de los primeros mártires del movimiento de presos palestinos.',
    imagen: '/images/uploads/3-martires-buraq.jpg',
    altImagen: 'Retrato de Fouad Hijazi, Atta al-Zeer y Mohammed Khalil Jamjoum, los tres mártires de Al-Buraq ejecutados en 1930',
    contenido: `
<p>El 17 de junio de 1930, las autoridades del Mandato británico ahorcaron en la prisión de Akka a Fouad Hijazi, Atta al-Zeer y Mohammed Khalil Jamjoum, tres de los primeros mártires del movimiento de presos palestinos. Su ejecución fue la respuesta colonial a su participación en la Revolución de Al-Buraq del año anterior, un levantamiento que estalló cuando grupos sionistas, tras una manifestación en el Muro de al-Buraq, izaron banderas sionistas y proclamaron que el lugar les pertenecía. Aquella provocación desencadenó protestas en Jerusalén, Haifa, Yafa y Safad, y las autoridades británicas detuvieron a cientos de palestinos. Veintiséis fueron condenados inicialmente a muerte; la presión popular logró que la mayoría de las penas fueran conmutadas por cadena perpetua, pero las de Hijazi, al-Zeer y Jamjoum se mantuvieron firmes.</p>

<p>Los tres hombres tenían perfiles distintos, pero compartían un mismo compromiso anticolonial. Fouad Hijazi, nacido en Safad en 1904, había estudiado en la Universidad Americana de Beirut y dejó un mensaje a su familia antes de morir en el que pedía que el 17 de junio fuera recordado cada año con discursos y canciones por Palestina. Mohammed Jamjoum, nacido en al-Khalil en 1902, también había pasado por la Universidad Americana de Beirut. Atta al-Zeer, nacido en la misma ciudad en 1895, era agricultor y obrero manual, conocido por su valor y su fuerza física. El día de la ejecución, se declaró una huelga general en toda Palestina y miles de personas se concentraron en Yafa, Haifa, al-Khalil, Nablus y Akka, desafiando la prohibición británica de enterrar los cuerpos en sus ciudades de origen.</p>

<p>Su memoria quedó inextricablemente unida a la cultura popular palestina. La canción «Min Sijjin Akka» («Desde la prisión de Akka»), atribuida al poeta obrero Nuḥ Ibrahim —quien años después moriría combatiendo en la revolución de 1936-1939—, se convirtió en un himno que aún hoy se entona en actos nacionales y celebraciones. El poeta Ibrahim Tuqan los inmortalizó en su poema «Martes Rojo», y el propio Fouad Hijazi dejó escrito que su muerte debía ser motivo de celebración, porque «la nación que se enfrenta a su miseria y lucha, es una nación que no morirá». A casi un siglo de distancia, la ejecución de estos tres mártires sigue siendo un símbolo de la continuidad de la resistencia palestina frente al colonialismo y la ocupación, y su legado resuena en la lucha actual por la liberación y el retorno.</p>

<h2>Fuentes</h2>

<ol>
  <li>Red de Solidaridad con los Presos Políticos Palestinos (Samidoun): «La revolución de Al-Buraq: El legado, la lucha continua y el movimiento de los presos palestinos» (17 de junio de 2017; versión actualizada). <a href="https://samidoun.net/la-revolucion-de-al-buraq-el-legado-la-lucha-continua-y-el-movimiento-de-los-presos-palestinos/" rel="noopener" target="_blank">samidoun.net</a></li>
  <li>Palestinapedia: artículo sobre la revolución de Al-Buraq de 1929. <a href="https://www.palestinapedia.net/%D8%AB%D9%88%D8%B1%D8%A9-1929-%D8%A7%D9%84%D8%A8%D8%B1%D8%A7%D9%82" rel="noopener" target="_blank">palestinapedia.net</a></li>
</ol>

<div class="video-embed">
  <iframe src="https://www.youtube-nocookie.com/embed/zWaoL_iGwlQ" title="«Min Sijjin Akka» (Desde la prisión de Akka), por Hussein Munzer" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>
</div>

<div class="video-embed">
  <iframe src="https://www.youtube-nocookie.com/embed/5yykxl6OIp4" title="«Min Sijjin Akka»: el funeral de Mohammed Jamjoum y Fouad Hijazi" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>
</div>

<div class="video-embed video-embed--vertical">
  <iframe src="https://www.youtube-nocookie.com/embed/jZX7r638CAA" title="«Min Sijjin Akka», por Dalal Abu Amneh" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>
</div>
`
  },
  {
    id: 'balfour',
    titulo: 'Aniversario de la Declaración Balfour (1917)',
    dia: 2,
    mes: 11,
    anio: 1917,
    descripcion: 'La Declaración Balfour fue una carta enviada el 2 de noviembre de 1917 y difundida una semana más tarde en la prensa británica en la que el Gobierno del Reino Unido manifestó su apoyo a la creación de un «hogar nacional judío» en Palestina, un territorio habitado mayoritariamente por población árabe palestina.',
    imagen: '/images/efemerides/balfour-declaracion.jpg',
    altImagen: 'Carta de la Declaración Balfour, firmada el 2 de noviembre de 1917',
    creditoImagen: 'Declaración Balfour (1917). British Library, vía Wikimedia Commons. Dominio público.',
    contenido: `
<p>La Declaración Balfour fue una carta enviada el 2 de noviembre de 1917 y difundida una semana más tarde en la prensa británica en la que el Gobierno del Reino Unido manifestó su apoyo a la creación de un «hogar nacional judío» en Palestina, un territorio habitado mayoritariamente por población árabe palestina. Esta declaración constituyó un punto de inflexión en la historia de la región y sentó las bases para el posterior establecimiento del Estado de Israel en 1948.</p>

<h2>¿Por qué fue tan importante?</h2>

<p>A principios del siglo XX, Palestina formaba parte del Imperio otomano y era una sociedad diversa, en la que convivían comunidades musulmanas, cristianas y judías.</p>

<p>El movimiento sionista, surgido en Europa a finales del siglo XIX, buscaba establecer un hogar nacional judío en Palestina. Para llevar adelante este proyecto, necesitaba el respaldo de una gran potencia internacional.</p>

<p>Ese apoyo llegó del Reino Unido en 1917, durante la Primera Guerra Mundial. El Gobierno británico, a través de su ministro de Asuntos Exteriores, Arthur James Balfour, anunció en una carta dirigida a Lionel Walter Rothschild, representante destacado de la comunidad judía británica que apoyaba la creación de un hogar nacional judío en Palestina.</p>

<p>La población palestina, mayoritaria en aquel territorio, no fue consultada sobre su futuro.</p>

<p>La declaración abrió una nueva etapa de respaldo británico a la colonización sionista de Palestina, que se intensificó durante el Mandato británico (1922-1948). La población palestina respondió con protestas, movilizaciones y distintas formas de resistencia, en las que destaca la participación activa de las mujeres.</p>

<p>Como explica el historiador Jorge Ramos Tolosa <a href="https://www.infolibre.es/opinion/plaza-publica/balfour-oslo-100-anos-complicidad-internacional-colonizacion-palestina-ii_1_1147171.html" rel="noopener" target="_blank">(1)</a>, la Declaración Balfour refleja cómo una potencia colonial europea decidió sobre el futuro de un territorio sin tener en cuenta la voluntad de su población autóctona.</p>

<p>Este proceso histórico es fundamental para comprender la creación del Estado de Israel en 1948 y la Nakba («catástrofe» en árabe), durante la cual cientos de miles de palestinos fueron expulsados o huyeron de sus hogares.</p>

<h2>Fuentes</h2>

<ol>
  <li>Basallote, Antonio; Checa, Diego; López, Lucía; Ramos, Jorge: «De Balfour a Oslo: 100 años de complicidad internacional con la colonización de Palestina (y II)», <a href="https://www.infolibre.es/opinion/plaza-publica/balfour-oslo-100-anos-complicidad-internacional-colonizacion-palestina-ii_1_1147171.html" rel="noopener" target="_blank">infoLibre</a>.</li>
</ol>
`
  },
  {
    id: 'muros',
    titulo: 'Día Internacional contra los Muros y la Ocupación',
    dia: 9,
    mes: 11,
    descripcion: 'Cada 9 de noviembre, aniversario de la caída del Muro de Berlín, recordamos que en Palestina los muros siguen en pie: el muro de separación, las colonias, los puestos de control y las demoliciones de viviendas fragmentan el territorio y la vida cotidiana del pueblo palestino. Denunciamos también a las empresas y a los Estados que se lucran con la ocupación.'
  },
  {
    id: 'arafat',
    titulo: 'Aniversario del asesinato de Yasser Arafat',
    dia: 13,
    mes: 11,
    anio: 2004,
    descripcion: 'El 11 de noviembre de 2004 fallecía en el hospital militar de Clamart, en Francia, Yasser Arafat, presidente de la Organización para la Liberación de Palestina y de la Autoridad Nacional Palestina, y símbolo de la lucha por la autodeterminación del pueblo palestino. Las circunstancias de su muerte nunca se han aclarado por completo.'
  },
  {
    id: 'infancia',
    titulo: 'Día Mundial de la Infancia: la infancia palestina bajo ocupación',
    dia: 20,
    mes: 11,
    descripcion: 'El 20 de noviembre, Día Mundial de la Infancia, ponemos el foco en los niños y las niñas palestinas, que crecen bajo ocupación militar, bloqueo y ataques. Reclamamos el cumplimiento de la Convención sobre los Derechos del Niño para toda la infancia palestina, sin excepciones, y el fin de la impunidad ante los crímenes contra la niñez.'
  },
  {
    id: '29n-dia-particion',
    titulo: 'Día de la Partición de Palestina',
    dia: 29,
    mes: 11,
    anio: 1947,
    descripcion: 'El 29 de noviembre de 1947 la Asamblea General de la ONU aprobó la resolución 181, que dividía Palestina sin consultar a su población. Cada año recordamos lo que supuso y reivindicamos el derecho del pueblo palestino a decidir su futuro.',
    imagen: '/images/efemerides/29n-particion-hypocrisy.webp',
    altImagen: 'Ilustración en dos viñetas: en 1947 la ONU entrega a un hombre palestino la resolución 181 entre hojas de olivo; en 1978 le entrega el Día Internacional de Solidaridad entre alambradas de espino.',
    creditoImagen: 'Ilustración de Shadi Haddadin (@shadi_haddadin) para @flyers_for_falastin. «Observing Hypocrisy».',
    contenido: `
<p>El 29 de noviembre suele presentarse como el Día Internacional de Solidaridad con el Pueblo Palestino. Sin embargo, para muchas personas palestinas esta fecha marca también el recuerdo de una decisión que cambió el destino de nuestro país: la aprobación, en 1947, de la partición de Palestina por parte de la ONU.</p>

<p>Desde entonces, generaciones de palestinos han vivido las consecuencias de un proceso que supuso el desarraigo de cientos de miles de personas, la pérdida de sus hogares y la negación continuada de derechos fundamentales.</p>

<p>Recordar esta fecha no consiste únicamente en expresar solidaridad. Consiste también en afirmar un principio universal: ningún pueblo debe sufrir discriminación, expulsión, ocupación o privación de derechos por razón de su origen, identidad o pertenencia nacional.</p>

<p>El pueblo palestino y su diáspora tiene derecho a retornar a su tierra y pueblos de origen, a vivir con libertad, igualdad, seguridad y dignidad. Tiene derecho a preservar su identidad, su memoria y su vínculo con la tierra en la que ha vivido durante generaciones. Y tiene derecho, como cualquier otro pueblo, a decidir libremente su futuro.</p>

<p>En un momento en que Palestina sigue enfrentándose al genocidio, el desplazamiento forzado y la negación de derechos básicos, la solidaridad adquiere un significado concreto: defender la igualdad de todos los seres humanos ante la ley y rechazar cualquier sistema basado en la dominación, la segregación o el despojo como el que impone el sionismo.</p>

<p>Porque la solidaridad con Palestina no trata solo del pasado. Trata del derecho de un pueblo a existir, vivir y prosperar en libertad y con dignidad. 🇵🇸</p>

<p><strong>Que viva nuestra Palestina libre desde el río hasta el mar.</strong></p>

<p class="firma-efemeride">Comunidad Hispano Palestina Jerusalén · <a href="https://t.me/comunidadpalestinamadrid">@comunidadpalestinamadrid</a></p>
`
  },
  {
    id: 'ddhh',
    titulo: 'Día de los Derechos Humanos',
    dia: 10,
    mes: 12,
    anio: 1948,
    descripcion: 'El 10 de diciembre de 1948 se aprobó la Declaración Universal de los Derechos Humanos. Ese día denunciamos que la ocupación y el apartheid israelíes vulneran de forma sistemática los derechos recogidos en la Declaración: la vida, la vivienda, la libertad de movimiento, la educación y la dignidad del pueblo palestino, y reclamamos que ningún Estado quede fuera de su cumplimiento.'
  }
];

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

/** "2 de noviembre" */
export function formatDiaMes(dia: number, mes: number): string {
  return dia + ' de ' + MESES[mes - 1];
}

/** Fecha (a mediodia local) de la proxima vez que cae la efemeride. */
export function proximaFechaEfemeride(e: Efemeride, desde: Date = hoy()): Date {
  const base = new Date(desde.getFullYear(), e.mes - 1, e.dia, 12);
  return base >= desde ? base : new Date(desde.getFullYear() + 1, e.mes - 1, e.dia, 12);
}

/** Efemerides ordenadas por proximidad, con la fecha de su proxima aparicion. */
export function efemeridesProximas(desde: Date = hoy()): { efemeride: Efemeride; fecha: Date }[] {
  return EFEMERIDES.map((efemeride) => ({ efemeride, fecha: proximaFechaEfemeride(efemeride, desde) }))
    .sort((a, b) => a.fecha.getTime() - b.fecha.getTime());
}

export function getEfemeride(id: string): Efemeride | undefined {
  return EFEMERIDES.find((e) => e.id === id);
}
