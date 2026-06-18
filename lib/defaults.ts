/**
 * Datos reales y por defecto de la Parroquia San José de Calasanz (Medellín).
 * Se usan en el script de seed y como respaldo si la base de datos está vacía.
 */

export const DEFAULT_SITE_INFO = {
  key: "main",
  parishName: "Parroquia San José de Calasanz",
  tagline: "Una comunidad de fe al servicio del barrio Calasanz",
  history:
    "La Parroquia San José de Calasanz es una comunidad católica confiada a los Padres Escolapios (Orden de las Escuelas Pías), congregación fundada por el propio San José de Calasanz, pionero de la educación cristiana de los niños y jóvenes. Ubicada en el barrio Calasanz de Medellín, acompaña la vida espiritual de las familias del sector a través de la celebración de los sacramentos, la formación en la fe y diversas obras pastorales y sociales.",
  mission:
    "Anunciar el Evangelio de Jesucristo, celebrar la fe en los sacramentos y servir a la comunidad —especialmente a los niños y jóvenes— siguiendo el carisma educativo y evangelizador de San José de Calasanz: «Piedad y Letras».",
  address: "Cra. 81B #48A-75, Barrio Calasanz, Medellín, Antioquia",
  phone: "604 207 9529",
  whatsapp: "311 705 8849",
  email: "parroquiacalasanz@escolapios.org.co",
  officeHours: "Lunes a viernes, 8:00 a.m. a 11:30 a.m.",
  parishPriest: "Pbro. Adriano Uribe Santos",
  vicaria: "Occidente",
  arciprestazgo: "San Simón Apóstol",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Parroquia+San+Jos%C3%A9+de+Calasanz+Carrera+81B+%2348A-75+Medell%C3%ADn&output=embed",
  facebookUrl: "",
  instagramUrl: "",
  youtubeUrl: "",
};

/** Programación de misas. dayIndex: 0=Dom..6=Sáb, 7=Festivos. */
export const DEFAULT_MASSES: { dayIndex: number; time: string; note?: string }[] =
  [
    { dayIndex: 0, time: "08:00" },
    { dayIndex: 0, time: "10:00" },
    { dayIndex: 0, time: "12:00" },
    { dayIndex: 0, time: "18:30" },
    { dayIndex: 1, time: "06:30" },
    { dayIndex: 1, time: "08:30" },
    { dayIndex: 1, time: "18:30" },
    { dayIndex: 2, time: "06:30" },
    { dayIndex: 2, time: "08:30" },
    { dayIndex: 2, time: "18:30" },
    { dayIndex: 3, time: "06:30" },
    { dayIndex: 3, time: "08:30" },
    { dayIndex: 3, time: "18:30" },
    { dayIndex: 4, time: "06:30" },
    { dayIndex: 4, time: "08:30" },
    { dayIndex: 4, time: "18:30" },
    { dayIndex: 5, time: "06:30" },
    { dayIndex: 5, time: "08:30" },
    { dayIndex: 5, time: "18:30" },
    { dayIndex: 6, time: "06:30" },
    { dayIndex: 6, time: "08:30" },
    { dayIndex: 6, time: "18:30" },
    { dayIndex: 7, time: "08:30", note: "Días festivos" },
    { dayIndex: 7, time: "18:30", note: "Días festivos" },
  ];

export const DEFAULT_SACRAMENTS = [
  {
    name: "Bautismo",
    slug: "bautismo",
    icon: "💧",
    summary:
      "El Bautismo es la puerta de entrada a la vida cristiana: nos hace hijos de Dios y miembros de la Iglesia.",
    requirements: [
      "Registro civil de nacimiento del niño.",
      "Fotocopia de la cédula de los padres.",
      "Padrinos que hayan recibido la Confirmación (casados por la Iglesia o solteros).",
      "Asistir a la charla pre-bautismal.",
    ],
    contactNote:
      "Inscripciones en el despacho parroquial en horario de oficina.",
    order: 1,
  },
  {
    name: "Primera Comunión",
    slug: "primera-comunion",
    icon: "🍞",
    summary:
      "La Eucaristía es el alimento espiritual del cristiano. Los niños se preparan durante el año de catequesis.",
    requirements: [
      "Partida de bautismo del niño.",
      "Estar inscrito en la catequesis parroquial.",
      "Acompañamiento de los padres en el proceso de formación.",
    ],
    contactNote: "Inscripciones a la catequesis al inicio del año.",
    order: 2,
  },
  {
    name: "Confirmación",
    slug: "confirmacion",
    icon: "🕊️",
    summary:
      "La Confirmación fortalece con el Espíritu Santo la gracia recibida en el Bautismo.",
    requirements: [
      "Partida de bautismo.",
      "Haber recibido la Primera Comunión.",
      "Participar en el proceso de preparación.",
    ],
    contactNote: "Consulta las fechas de preparación en el despacho.",
    order: 3,
  },
  {
    name: "Matrimonio",
    slug: "matrimonio",
    icon: "💍",
    summary:
      "El Matrimonio es la alianza por la cual un hombre y una mujer constituyen una comunidad de vida y amor.",
    requirements: [
      "Partidas de bautismo recientes de los novios (no mayores a 6 meses).",
      "Realizar el curso prematrimonial.",
      "Documentos de identidad y datos de dos testigos.",
      "Programar la entrevista con el sacerdote.",
    ],
    contactNote:
      "Acércate al despacho parroquial con anticipación para programar la fecha.",
    order: 4,
  },
  {
    name: "Reconciliación (Confesión)",
    slug: "reconciliacion",
    icon: "✝️",
    summary:
      "El sacramento de la Reconciliación nos ofrece el perdón de Dios y la paz del corazón.",
    requirements: [
      "Disponible antes de cada misa o solicitándolo en el despacho.",
    ],
    contactNote: "Acércate antes de las celebraciones o pide una cita.",
    order: 5,
  },
  {
    name: "Unción de los enfermos",
    slug: "uncion-enfermos",
    icon: "🙏",
    summary:
      "Sacramento de consuelo y fortaleza para quienes atraviesan una enfermedad grave o la edad avanzada.",
    requirements: [
      "Solicitarlo en el despacho parroquial.",
      "Indicar la dirección para visitar a domicilio si es necesario.",
    ],
    contactNote: "Para enfermos a domicilio, comunícate con la parroquia.",
    order: 6,
  },
];

export const DEFAULT_WORKSHOPS = [
  {
    title: "Catequesis de Primera Comunión",
    description:
      "Formación en la fe para los niños que se preparan para recibir por primera vez la Eucaristía.",
    schedule: "Sábados, 9:00 a.m.",
    location: "Salones parroquiales",
    active: true,
    order: 1,
  },
  {
    title: "Grupo de Confirmación",
    description:
      "Acompañamiento a jóvenes en su preparación para el sacramento de la Confirmación.",
    schedule: "Sábados, 10:30 a.m.",
    location: "Salones parroquiales",
    active: true,
    order: 2,
  },
  {
    title: "Coro Parroquial",
    description:
      "Ministerio de música que anima las celebraciones litúrgicas. Abierto a quienes deseen servir con el canto.",
    schedule: "Ensayos los jueves, 7:00 p.m.",
    location: "Templo parroquial",
    active: true,
    order: 3,
  },
  {
    title: "Pastoral Familiar",
    description:
      "Espacio de formación y acompañamiento para los matrimonios y las familias de la comunidad.",
    schedule: "Reuniones mensuales",
    location: "Salones parroquiales",
    active: true,
    order: 4,
  },
];

export const DEFAULT_INITIATIVES = [
  {
    title: "Pastoral Social",
    description:
      "Acciones de caridad y acompañamiento a las familias más necesitadas del barrio Calasanz, siguiendo el mandato del Evangelio.",
    active: true,
    order: 1,
  },
  {
    title: "Adoración al Santísimo",
    description:
      "Espacios de oración y adoración eucarística para fortalecer la vida espiritual de la comunidad.",
    active: true,
    order: 2,
  },
  {
    title: "Escuela Pía (carisma calasancio)",
    description:
      "Inspirados en San José de Calasanz, promovemos la educación cristiana de niños y jóvenes uniendo «Piedad y Letras».",
    active: true,
    order: 3,
  },
];
