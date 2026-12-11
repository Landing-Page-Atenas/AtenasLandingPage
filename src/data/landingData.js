import { assetUrl } from '../utils/assetUrl';

export const NAV_LINKS = [
  { href: '#proyecto', label: 'Proyecto' },
  { href: '#areas', label: 'Áreas comunes' },
  { href: '#interiores', label: 'Interiores' },
  { href: '#ubicacion', label: 'Ubicación' },
  { href: '#contacto', label: 'Contáctanos', isButton: true },
];

export const PROJECT_FACTS = [
  { value: '12', label: 'PISOS' },
  { value: '48', label: 'DEPARTAMENTOS' },
  { value: '2–3', label: 'DORMITORIOS' },
];

export const COMMON_AREAS_GALLERY = [
  { src: assetUrl('assets/proyecto/areas/recepcion-01.webp'), alt: 'Recepción principal', caption: 'Recepción principal' },
  { src: assetUrl('assets/proyecto/areas/recepcion-02.webp'), alt: 'Hall de ingreso', caption: 'Hall de ingreso' },
  { src: assetUrl('assets/proyecto/areas/recepcion-00.webp'), alt: 'Lobby', caption: 'Lobby' },
  { src: assetUrl('assets/proyecto/areas/recepcion-2-01.webp'), alt: 'Lobby lounge', caption: 'Lobby lounge' },
  { src: assetUrl('assets/proyecto/areas/recepcion-2-02.webp'), alt: 'Sala de espera', caption: 'Sala de espera' },
  { src: assetUrl('assets/proyecto/areas/coworking-01.webp'), alt: 'Coworking', caption: 'Coworking' },
  { src: assetUrl('assets/proyecto/areas/coworking-02.webp'), alt: 'Zona coworking', caption: 'Zona coworking' },
  { src: assetUrl('assets/proyecto/areas/gym.webp'), alt: 'Gimnasio', caption: 'Gimnasio' },
  { src: assetUrl('assets/proyecto/areas/sum-01.webp'), alt: 'Salón de usos múltiples', caption: 'Salón de usos múltiples' },
  { src: assetUrl('assets/proyecto/areas/sum-02.webp'), alt: 'Zona social SUM', caption: 'Zona social SUM' },
  { src: assetUrl('assets/proyecto/areas/terraza-1er-piso-01.webp'), alt: 'Terraza 1er piso', caption: 'Terraza 1er piso' },
  { src: assetUrl('assets/proyecto/areas/terraza-1er-piso-02.webp'), alt: 'Patio terraza', caption: 'Patio terraza' },
  { src: assetUrl('assets/proyecto/areas/terraza-azotea-01.webp'), alt: 'Terraza azotea', caption: 'Terraza azotea' },
  { src: assetUrl('assets/proyecto/areas/terraza-azotea-02.webp'), alt: 'Lounge azotea', caption: 'Lounge azotea' },
  { src: assetUrl('assets/proyecto/areas/zona-mascotas-01.webp'), alt: 'Zona de mascotas', caption: 'Zona de mascotas' },
  { src: assetUrl('assets/proyecto/areas/zona-mascotas-02.webp'), alt: 'Pet zone', caption: 'Pet zone' },
  { src: assetUrl('assets/proyecto/areas/zona-ninos.webp'), alt: 'Zona de niños', caption: 'Zona de niños' },
];

const videoItem = (videoPath, posterPath, caption) => ({
  mediaType: 'video',
  src: assetUrl(posterPath),
  alt: `Recorrido en video: ${caption}`,
  caption,
  videoUrl: assetUrl(videoPath),
});

export const INTERIOR_CATEGORIES = [
  {
    id: 'flat',
    label: 'Departamentos Flat',
    items: [
      { src: assetUrl('assets/proyecto/interiores/flat-panoramico.webp'), alt: 'Vista panorámica Flat', caption: 'Vista panorámica' },
      { src: assetUrl('assets/proyecto/interiores/flat-sala-01.webp'), alt: 'Sala Flat', caption: 'Sala' },
      { src: assetUrl('assets/proyecto/interiores/flat-sala-comedor-01.webp'), alt: 'Sala comedor Flat', caption: 'Sala comedor' },
      { src: assetUrl('assets/proyecto/interiores/flat-sala-comedor-02.webp'), alt: 'Comedor Flat', caption: 'Comedor' },
      { src: assetUrl('assets/proyecto/interiores/flat-cocina-01.webp'), alt: 'Cocina abierta Flat', caption: 'Cocina abierta' },
      { src: assetUrl('assets/proyecto/interiores/flat-cocina-02.webp'), alt: 'Cocina equipada Flat', caption: 'Cocina equipada' },
      { src: assetUrl('assets/proyecto/interiores/flat-cuarto-01-a.webp'), alt: 'Dormitorio principal Flat', caption: 'Dormitorio principal' },
      { src: assetUrl('assets/proyecto/interiores/flat-cuarto-01-b.webp'), alt: 'Detalle dormitorio principal Flat', caption: 'Dormitorio principal' },
      { src: assetUrl('assets/proyecto/interiores/flat-cuarto-02-a.webp'), alt: 'Dormitorio secundario Flat', caption: 'Dormitorio secundario' },
      { src: assetUrl('assets/proyecto/interiores/flat-cuarto-02-b.webp'), alt: 'Dormitorio juvenil Flat', caption: 'Dormitorio juvenil' },
      { src: assetUrl('assets/proyecto/interiores/flat-cuarto-03-a.webp'), alt: 'Tercer dormitorio Flat', caption: 'Tercer dormitorio' },
      { src: assetUrl('assets/proyecto/interiores/flat-cuarto-03-b.webp'), alt: 'Estudio / dormitorio Flat', caption: 'Estudio / dormitorio' },
      { src: assetUrl('assets/proyecto/interiores/flat-bano-01.webp'), alt: 'Baño principal Flat', caption: 'Baño principal' },
      { src: assetUrl('assets/proyecto/interiores/flat-bano-02.webp'), alt: 'Baño secundario Flat', caption: 'Baño secundario' },
      { src: assetUrl('assets/proyecto/interiores/flat-lavanderia.webp'), alt: 'Lavandería Flat', caption: 'Lavandería' },
    ],
  },
  {
    id: 'duplex',
    label: 'Dúplex 904',
    items: [
      { src: assetUrl('assets/proyecto/interiores/duplex-sala-doble-altura-01.webp'), alt: 'Sala doble altura Dúplex', caption: 'Sala doble altura' },
      { src: assetUrl('assets/proyecto/interiores/duplex-sala-doble-altura-02.webp'), alt: 'Sala social Dúplex', caption: 'Sala social' },
      { src: assetUrl('assets/proyecto/interiores/duplex-sala-aerea.webp'), alt: 'Sala aérea Dúplex', caption: 'Sala aérea' },
      { src: assetUrl('assets/proyecto/interiores/duplex-hall-doble-altura.webp'), alt: 'Hall doble altura Dúplex', caption: 'Hall doble altura' },
      { src: assetUrl('assets/proyecto/interiores/duplex-hall-2do-piso.webp'), alt: 'Hall 2do piso Dúplex', caption: 'Hall 2do piso' },
      { src: assetUrl('assets/proyecto/interiores/duplex-escalera.webp'), alt: 'Escalera Dúplex', caption: 'Escalera' },
      { src: assetUrl('assets/proyecto/interiores/duplex-cocina-01.webp'), alt: 'Cocina Dúplex', caption: 'Cocina' },
      { src: assetUrl('assets/proyecto/interiores/duplex-cocina-02.webp'), alt: 'Barra de cocina Dúplex', caption: 'Barra de cocina' },
      { src: assetUrl('assets/proyecto/interiores/duplex-cuarto-principal.webp'), alt: 'Dormitorio principal Dúplex', caption: 'Dormitorio principal' },
      { src: assetUrl('assets/proyecto/interiores/duplex-cuarto-01.webp'), alt: 'Dormitorio 01 Dúplex', caption: 'Dormitorio 01' },
      { src: assetUrl('assets/proyecto/interiores/duplex-cuarto-02-a.webp'), alt: 'Dormitorio 02 Dúplex', caption: 'Dormitorio 02' },
      { src: assetUrl('assets/proyecto/interiores/duplex-cuarto-02-b.webp'), alt: 'Detalle dormitorio Dúplex', caption: 'Detalle dormitorio' },
      { src: assetUrl('assets/proyecto/interiores/duplex-bano-visita.webp'), alt: 'Baño de visita Dúplex', caption: 'Baño de visita' },
      { src: assetUrl('assets/proyecto/interiores/duplex-bano-2do-piso.webp'), alt: 'Baño 2do piso Dúplex', caption: 'Baño 2do piso' },
    ],
  },
  {
    id: 'videos',
    label: 'Recorridos en video',
    items: [
      videoItem('assets/proyecto/videos/duplex-sala-doble-altura.mp4', 'assets/proyecto/interiores/duplex-sala-doble-altura-01.webp', 'Sala doble altura · Dúplex'),
      videoItem('assets/proyecto/videos/duplex-hall-doble-altura.mp4', 'assets/proyecto/interiores/duplex-hall-doble-altura.webp', 'Hall doble altura · Dúplex'),
      videoItem('assets/proyecto/videos/duplex-cocina.mp4', 'assets/proyecto/interiores/duplex-cocina-01.webp', 'Cocina · Dúplex'),
      videoItem('assets/proyecto/videos/duplex-dormitorio.mp4', 'assets/proyecto/interiores/duplex-cuarto-principal.webp', 'Dormitorio · Dúplex'),
      videoItem('assets/proyecto/videos/duplex-bano-2do-piso.mp4', 'assets/proyecto/interiores/duplex-bano-2do-piso.webp', 'Baño 2do piso · Dúplex'),
      videoItem('assets/proyecto/videos/flat-sala-comedor.mp4', 'assets/proyecto/interiores/flat-sala-comedor-01.webp', 'Sala comedor · Flat'),
      videoItem('assets/proyecto/videos/flat-sala-social.mp4', 'assets/proyecto/interiores/flat-sala-comedor-02.webp', 'Sala social · Flat'),
      videoItem('assets/proyecto/videos/flat-cocina.mp4', 'assets/proyecto/interiores/flat-cocina-01.webp', 'Cocina · Flat'),
      videoItem('assets/proyecto/videos/flat-dormitorio-principal.mp4', 'assets/proyecto/interiores/flat-cuarto-01-a.webp', 'Dormitorio principal · Flat'),
      videoItem('assets/proyecto/videos/flat-bano-principal.mp4', 'assets/proyecto/interiores/flat-bano-01.webp', 'Baño principal · Flat'),
    ],
  },
];

export const TYPOLOGIES = [
  {
    id: 'flat-201-1001',
    group: 'flat',
    label: 'Dpt. 201 al 1001 · Fila 1',
    src: assetUrl('assets/proyecto/plantas/dpt-201-1001-fila-1.webp'),
    alt: 'Planta comercial departamento 201 al 1001 Fila 1',
    brochureUrl: '#contacto',
  },
  {
    id: 'flat-1101',
    group: 'flat',
    label: 'Dpt. 1101 · Fila 1',
    src: assetUrl('assets/proyecto/plantas/dpt-1101-fila-1.webp'),
    alt: 'Planta comercial departamento 1101 Fila 1',
    brochureUrl: '#contacto',
  },
  {
    id: 'flat-202-902',
    group: 'flat',
    label: 'Dpt. 202 / 502 / 602 / 902 · Fila 2',
    src: assetUrl('assets/proyecto/plantas/dpt-202-502-602-902-fila-2.webp'),
    alt: 'Planta comercial departamentos 202, 502, 602 y 902 Fila 2',
    brochureUrl: '#contacto',
  },
  {
    id: 'flat-1002',
    group: 'flat',
    label: 'Dpt. 1002 · Fila 2',
    src: assetUrl('assets/proyecto/plantas/dpt-1002-fila-2.webp'),
    alt: 'Planta comercial departamento 1002 Fila 2',
    brochureUrl: '#contacto',
  },
  {
    id: 'flat-203-1103',
    group: 'flat',
    label: 'Dpt. 203 al 1103 · Fila 3',
    src: assetUrl('assets/proyecto/plantas/dpt-203-1103-fila-3.webp'),
    alt: 'Planta comercial departamentos 203 al 1103 Fila 3',
    brochureUrl: '#contacto',
  },
  {
    id: 'flat-204-804',
    group: 'flat',
    label: 'Dpt. 204 / 404 / 604 / 804 · Fila 4',
    src: assetUrl('assets/proyecto/plantas/dpt-204-404-604-804-fila-4.webp'),
    alt: 'Planta comercial departamentos 204, 404, 604 y 804 Fila 4',
    brochureUrl: '#contacto',
  },
  {
    id: 'flat-304-704',
    group: 'flat',
    label: 'Dpt. 304 / 504 / 704 · Fila 4',
    src: assetUrl('assets/proyecto/plantas/dpt-304-504-704-fila-4.webp'),
    alt: 'Planta comercial departamentos 304, 504 y 704 Fila 4',
    brochureUrl: '#contacto',
  },
  {
    id: 'duplex-302-702',
    group: 'duplex',
    label: 'Dúplex 302 – 702 · Fila 2',
    levels: [
      { id: 'n1', label: 'Nivel 1', src: assetUrl('assets/proyecto/plantas/duplex1-302-702-fila-2.webp') },
      { id: 'n2', label: 'Nivel 2', src: assetUrl('assets/proyecto/plantas/duplex2-302-702-fila-2.webp') },
    ],
    alt: 'Planta comercial Dúplex 302 – 702 Fila 2',
    brochureUrl: '#contacto',
  },
  {
    id: 'duplex-904',
    group: 'duplex',
    label: 'Dúplex 904 · Fila 4',
    levels: [
      { id: 'n1', label: 'Nivel 1', src: assetUrl('assets/proyecto/plantas/duplex1-904-fila-4.webp') },
      { id: 'n2', label: 'Nivel 2', src: assetUrl('assets/proyecto/plantas/duplex2-904-fila-4.webp') },
    ],
    alt: 'Planta comercial Dúplex 904 Fila 4',
    brochureUrl: '#contacto',
  },
  {
    id: 'duplex-1102',
    group: 'duplex',
    label: 'Dúplex 1102 · Fila 2',
    levels: [
      { id: 'n1', label: 'Nivel 1', src: assetUrl('assets/proyecto/plantas/duplex1-1102-fila-2.webp') },
      { id: 'n2', label: 'Nivel 2', src: assetUrl('assets/proyecto/plantas/duplex2-1102-fila-2.webp') },
    ],
    alt: 'Planta comercial Dúplex 1102 Fila 2',
    brochureUrl: '#contacto',
  },
  {
    id: 'duplex-1104',
    group: 'duplex',
    label: 'Dúplex 1104 · Fila 4',
    levels: [
      { id: 'n1', label: 'Nivel 1', src: assetUrl('assets/proyecto/plantas/duplex1-1104-fila-4.webp') },
      { id: 'n2', label: 'Nivel 2', src: assetUrl('assets/proyecto/plantas/duplex2-1104-fila-4.webp') },
    ],
    alt: 'Planta comercial Dúplex 1104 Fila 4',
    brochureUrl: '#contacto',
  },
  {
    id: 'duplex-1201',
    group: 'duplex',
    label: 'Dúplex 1201 · Fila 1',
    levels: [
      { id: 'n1', label: 'Nivel 1', src: assetUrl('assets/proyecto/plantas/duplex1-1201-fila-1.webp') },
      { id: 'n2', label: 'Nivel 2', src: assetUrl('assets/proyecto/plantas/duplex2-1201-fila-1.webp') },
    ],
    alt: 'Planta comercial Dúplex 1201 Fila 1',
    brochureUrl: '#contacto',
  },
  {
    id: 'duplex-1203',
    group: 'duplex',
    label: 'Dúplex 1203 · Fila 3',
    levels: [
      { id: 'n1', label: 'Nivel 1', src: assetUrl('assets/proyecto/plantas/duplex1-1203-fila-3.webp') },
      { id: 'n2', label: 'Nivel 2', src: assetUrl('assets/proyecto/plantas/duplex2-1203-fila-3.webp') },
    ],
    alt: 'Planta comercial Dúplex 1203 Fila 3',
    brochureUrl: '#contacto',
  },
];

export const LOCATION_INFO = {
  mapsUrl:
    'https://www.google.com/maps/place/Jr.+Rep%C3%BAblica+del+L%C3%ADbano+161,+Lima+15023/@-12.0833132,-76.9790447,17z',
  mapImageSrc: assetUrl('assets/mapa-atenas.png'),
  mapImageAlt: 'Mapa de ubicación del proyecto Atenas en Jr. República del Líbano 161, Surco',
};

export const LOCATION_CATEGORIES = [
  {
    id: 'supermercados',
    label: 'Supermercados',
    places: [
      {
        id: 'plaza-vea-jockey',
        name: 'Plaza Vea Jockey',
        mapsQuery: 'Plaza Vea Jockey Plaza, Santiago de Surco, Lima',
        xPct: 73.07,
        yPct: 63.37,
      },
      {
        id: 'tottus-jockey',
        name: 'Tottus Jockey Plaza',
        mapsQuery: 'Tottus Jockey Plaza, Santiago de Surco, Lima',
        xPct: 52.02,
        yPct: 70.25,
      },
      {
        id: 'plaza-vea-salamanca',
        name: 'Plaza Vea Salamanca',
        mapsQuery: 'Plaza Vea Salamanca, Ate, Lima',
        xPct: 10.55,
        yPct: 20.17,
      },
      {
        id: 'tambo-paracas',
        name: 'Tambo+ Neptuno',
        mapsQuery: 'Tambo Av Los Paracas, Santiago de Surco, Lima',
        xPct: 48.91,
        yPct: 35.71,
      },
      {
        id: 'oxxo-palmeras',
        name: 'Oxxo Monterrico',
        mapsQuery: 'Oxxo Av Las Palmeras, Santiago de Surco, Lima',
        xPct: 89.04,
        yPct: 70.76,
      },
    ],
  },
  {
    id: 'centros-comerciales',
    label: 'Centros comerciales',
    places: [
      {
        id: 'jockey-plaza',
        name: 'C.C. Jockey Plaza',
        mapsQuery: 'Centro Comercial Jockey Plaza, Santiago de Surco, Lima',
        xPct: 67.47,
        yPct: 73.58,
      },
      {
        id: 'boulevard-jockey',
        name: 'Boulevard Jockey',
        mapsQuery: 'Boulevard Jockey Plaza, Santiago de Surco, Lima',
        xPct: 75.9,
        yPct: 66.04,
      },
      {
        id: 'sodimac-jockey',
        name: 'Sodimac',
        mapsQuery: 'Sodimac Jockey Plaza, Santiago de Surco, Lima',
        xPct: 53.04,
        yPct: 81.13,
      },
      {
        id: 'falabella-jockey',
        name: 'Falabella',
        mapsQuery: 'Saga Falabella Jockey Plaza, Santiago de Surco, Lima',
        xPct: 58.84,
        yPct: 79.23,
        labelPosition: 'bottom',
      },
      {
        id: 'ripley-jockey',
        name: 'Ripley',
        mapsQuery: 'Ripley Jockey Plaza, Santiago de Surco, Lima',
        xPct: 74.81,
        yPct: 75.51,
        labelPosition: 'bottom',
      },
    ],
  },
  {
    id: 'colegios',
    label: 'Colegios',
    places: [
      {
        id: 'pamer-paracas',
        name: 'Colegio Pamer',
        mapsQuery: 'Colegio Pamer Salamanca, Ate, Lima',
        xPct: 48.58,
        yPct: 20.01,
        labelPosition: 'bottom',
      },
      {
        id: 'saco-oliveros',
        name: 'Colegio Saco Oliveros',
        mapsQuery: 'Colegio Saco Oliveros Salamanca, Ate, Lima',
        xPct: 45.97,
        yPct: 17.32,
      },
      {
        id: 'jj-rousseau',
        name: 'I.E. Juan Jacobo Rousseau',
        mapsQuery: 'Colegio Juan Jacobo Rousseau, Santiago de Surco, Lima',
        xPct: 55.42,
        yPct: 53.77,
      },
      {
        id: 'carbajal-segura',
        name: 'I.E. Fernando Carbajal',
        mapsQuery: 'I.E. 6039 Fernando Carbajal Segura, Ate, Lima',
        xPct: 34.03,
        yPct: 50.72,
      },
      {
        id: 'trilce-salamanca',
        name: 'Colegio Trilce',
        mapsQuery: 'Colegio Trilce Salamanca, Ate, Lima',
        xPct: 16.87,
        yPct: 17.92,
      },
      {
        id: 'icpna-monterrico',
        name: 'ICPNA Monterrico',
        mapsQuery: 'ICPNA Monterrico, Santiago de Surco, Lima',
        xPct: 91.28,
        yPct: 46.66,
      },
    ],
  },
  {
    id: 'salud',
    label: 'Salud',
    places: [
      {
        id: 'jockey-salud',
        name: 'Jockey Salud',
        mapsQuery: 'Jockey Salud, Santiago de Surco, Lima',
        xPct: 63.77,
        yPct: 66.08,
      },
      {
        id: 'clinica-arroyo',
        name: 'Clínica Kalieska Arroyo',
        mapsQuery: 'Clinica Kalieska Arroyo, Santiago de Surco, Lima',
        xPct: 55.39,
        yPct: 57.33,
      },
      {
        id: 'policlinico-salamanca',
        name: 'Policlínico Salamanca',
        mapsQuery: 'Policlinico Salamanca, Ate, Lima',
        xPct: 12.04,
        yPct: 18.53,
      },
    ],
  },
  {
    id: 'entretenimiento',
    label: 'Entretenimiento',
    places: [
      {
        id: 'cinemark-jockey',
        name: 'Cinemark',
        mapsQuery: 'Cinemark Jockey Plaza, Santiago de Surco, Lima',
        xPct: 72.6,
        yPct: 63.3,
      },
      {
        id: 'happyland-jockey',
        name: 'Happyland',
        mapsQuery: 'Happyland Jockey Plaza, Santiago de Surco, Lima',
        xPct: 63.89,
        yPct: 80.74,
      },
      {
        id: 'parque-neptuno',
        name: 'Parque Neptuno',
        mapsQuery: 'Parque Neptuno, Santiago de Surco, Lima',
        xPct: 76.88,
        yPct: 34.21,
      },
      {
        id: 'parque-amistad',
        name: 'Parque Amistad',
        mapsQuery: 'Parque Amistad, Ate, Lima',
        xPct: 38.22,
        yPct: 40.77,
      },
      {
        id: 'fight-lab',
        name: 'Fight Lab',
        mapsQuery: 'Fight Lab Peru, Santiago de Surco, Lima',
        xPct: 90.86,
        yPct: 69.67,
      },
    ],
  },
];

export const CONTACT_FIELDS = [
  { name: 'firstName', type: 'text', label: 'Nombre', autoComplete: 'given-name', required: true },
  { name: 'lastName', type: 'text', label: 'Apellido', autoComplete: 'family-name', required: false },
  { name: 'email', type: 'email', label: 'Correo electrónico', autoComplete: 'email', required: true },
  { name: 'phone', type: 'tel', label: 'Teléfono', autoComplete: 'tel', required: true },
];

export const LEGAL_LINKS = [
  { href: 'URL-POLITICAS-DE-PRIVACIDAD', label: 'Políticas de privacidad' },
  { href: 'URL-TERMINOS-Y-CONDICIONES', label: 'Términos y condiciones' },
];

export const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'URL-INSTAGRAM',
    iconPath:
      'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2.2A2.8 2.8 0 0 0 4.2 7v10A2.8 2.8 0 0 0 7 19.8h10a2.8 2.8 0 0 0 2.8-2.8V7A2.8 2.8 0 0 0 17 4.2H7zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6zM17.5 5.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z',
  },
  {
    name: 'Facebook',
    href: 'URL-FACEBOOK',
    iconPath:
      'M13.5 22v-8.8h3l.45-3.45H13.5V7.55c0-1 .28-1.68 1.72-1.68h1.84V2.78A24 24 0 0 0 14.38 2c-2.66 0-4.48 1.63-4.48 4.62v2.58H6.9v3.45h3V22h3.6z',
  },
  {
    name: 'LinkedIn',
    href: 'URL-LINKEDIN',
    iconPath:
      'M5.2 3a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM3.3 9h3.8v12H3.3zM9.4 9H13v1.65h.05A3.95 3.95 0 0 1 16.6 8.7c3.85 0 4.55 2.53 4.55 5.82V21h-3.8v-5.75c0-1.37-.03-3.13-1.9-3.13-1.9 0-2.2 1.48-2.2 3.03V21H9.4z',
  },
];
