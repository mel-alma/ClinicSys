export const categorias = [
  {
    id: 'terrestres',
    nombre: 'Animales terrestres',
    descripcion: 'Criaturas que dominan la tierra firme con fuerza, velocidad y adaptaciones sorprendentes.',
    icon: 'paw',
    color: '#b07a3c',
    animales: ['León', 'Elefante', 'Pangolín', 'Lobo', 'Tigre de Bengala'],
  },
  {
    id: 'marinos',
    nombre: 'Animales marinos',
    descripcion: 'Explora las profundidades donde habitan las criaturas más misteriosas del planeta.',
    icon: 'fish',
    color: '#2a7fc8',
    animales: ['Pulpo', 'Tiburón ballena', 'Mantarraya', 'Caballito de mar', 'Pez linterna'],
  },
  {
    id: 'aves',
    nombre: 'Aves del mundo',
    descripcion: 'Desde el colibrí hasta el cóndor, las aves conquistaron los cielos con plumas y astucia.',
    icon: 'bird',
    color: '#6a5aaa',
    animales: ['Guacamayo azul y amarillo', 'Búho nival', 'Kiwi', 'Cóndor andino', 'Pájaro lira'],
  },
  {
    id: 'insectos',
    nombre: 'Insectos y artrópodos',
    descripcion: 'Pequeños pero poderosos, los insectos representan el 80% de todas las especies animales.',
    icon: 'bug',
    color: '#3d7a5e',
    animales: ['Mantis religiosa', 'Mariposa morpho', 'Hormiga cortadora', 'Tarántula Goliat', 'Luciérnaga'],
  },
];

export const datoscuriosos = [
  'Los pulpos tienen tres corazones y sangre azul.',
  'El ajolote puede regenerar extremidades, ojos e incluso partes de su cerebro.',
  'Los cuervos reconocen rostros humanos y guardan rencor.',
  'El pangolín es el mamífero más traficado del mundo, cazado por sus escamas de queratina.',
  'Las mantarrayas tienen el cerebro más grande en proporción a su cuerpo de todos los peces.',
  'Los elefantes son los únicos animales además de los humanos que tienen rituales funerarios.',
  'Una sola colonia de hormigas cortadoras puede mover toneladas de tierra al año.',
  'El caballito de mar es el único animal en el que el macho queda embarazado.',
  'Los guacamayos pueden imitar hasta 200 palabras distintas y comprenden el contexto.',
  'El cóndor andino puede volar hasta 160 km sin batir las alas, usando corrientes térmicas.',
  'Las luciérnagas producen luz fría: casi el 100% de su energía se convierte en luz, no en calor.',
  'Los delfines tienen nombres individuales y se llaman entre sí con silbidos específicos.',
];

export const animalDestacado = {
  nombre: 'Pangolín',
  nombreCientifico: 'Manis temminckii',
  descripcion: 'El único mamífero verdaderamente escamoso del mundo, cubierto de escamas protectoras de queratina que actúan como una armadura natural.',
  estado: 'En peligro de extinción',
  datosClave: [
    'El mamífero más traficado del mundo.',
    'Sus escamas están hechas de queratina, el mismo material que las uñas humanas.',
    'Puede curvarse en una bola cerrada cuando se siente amenazado.',
    'No tienen dientes y usan su lengua larga y pegajosa para atrapar hormigas y termitas.',
  ],
  imagen: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Pangolin_Fotografier.jpg/1280px-Pangolin_Fotografier.jpg',
};

export const quizPreguntas = [
  {
    pregunta: '¿Cuántos corazones tiene un pulpo?',
    opciones: ['Uno', 'Dos', 'Tres', 'Cuatro'],
    correcta: 2,
    explicacion: 'El pulpo tiene tres corazones: dos branquiales que bombean sangre a las branquias y uno sistémico que la distribuye al cuerpo.',
  },
  {
    pregunta: '¿Qué animal puede regenerar partes de su cerebro?',
    opciones: ['Lagarto', 'Ajolote', 'Salamandra de fuego', 'Tritón'],
    correcta: 1,
    explicacion: 'El ajolote (Ambystoma mexicanum) es el único vertebrado capaz de regenerar su cerebro, corazón, extremidades y ojos a lo largo de su vida.',
  },
  {
    pregunta: '¿Cuál es el mamífero más traficado del mundo?',
    opciones: ['Tigre', 'Elefante', 'Pangolín', 'Rinoceronte'],
    correcta: 2,
    explicacion: 'El pangolín supera en volumen de tráfico ilegal a todos los demás mamíferos juntos, cazado principalmente por sus escamas y carne.',
  },
  {
    pregunta: '¿En qué especie el macho queda embarazado?',
    opciones: ['Delfín mular', 'Tiburón nodriza', 'Caballito de mar', 'Rana de Darwin'],
    correcta: 2,
    explicacion: 'En los caballitos de mar, la hembra deposita los huevos en la bolsa incubadora del macho, quien los gestiona durante el embarazo.',
  },
  {
    pregunta: '¿Cuántos km puede volar el cóndor sin batir las alas?',
    opciones: ['50 km', '80 km', '120 km', '160 km'],
    correcta: 3,
    explicacion: 'El cóndor andino puede planear hasta 160 km usando corrientes térmicas ascendentes sin un solo aleteo.',
  },
];
