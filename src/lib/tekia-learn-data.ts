export type ComponentId = "cpu" | "ram" | "ssd" | "gpu" | "motherboard" | "battery" | "cooling";

export interface HardwareComponentInfo {
  id: ComponentId;
  name: string;
  shortName: string;
  summary: string;
  mainFunction: string;
  everydayExample: string;
  tip: string;
}

export const HARDWARE_COMPONENTS: HardwareComponentInfo[] = [
  {
    id: "cpu",
    name: "Procesador (CPU)",
    shortName: "CPU",
    summary: "Es el cerebro de tu computadora: interpreta las instrucciones y coordina todo lo que haces.",
    mainFunction: "Ejecutar cálculos, abrir programas y responder con rapidez a cada clic o tarea.",
    everydayExample: "Es como un chef en la cocina: entre más hábil y organizado sea, más platillos (programas) prepara rápido y sin enredarse.",
    tip: "Para estudiar u oficina basta un procesador intermedio; para edición de video o 3D conviene uno más potente.",
  },
  {
    id: "ram",
    name: "Memoria RAM",
    shortName: "RAM",
    summary: "Es la memoria de trabajo temporal donde la computadora mantiene abiertas tus aplicaciones activas.",
    mainFunction: "Permitirte tener varias pestañas, documentos y programas abiertos al mismo tiempo sin que el equipo se congele.",
    everydayExample: "Es como el tamaño de tu escritorio: un escritorio amplio te deja tener libros, libreta y calculadora abiertos a la vez sin amontonarlos.",
    tip: "Hoy en día 8 GB sirven para uso básico y 16 GB te dan mucha tranquilidad para multitarea.",
  },
  {
    id: "ssd",
    name: "Almacenamiento (SSD)",
    shortName: "SSD",
    summary: "Es donde se guardan de forma permanente tus fotos, documentos, programas y el sistema operativo.",
    mainFunction: "Conservar tu información incluso cuando apagas la computadora y abrirla a gran velocidad.",
    everydayExample: "Es como un archivero súper ordenado: a diferencia de los discos antiguos, un SSD encuentra y abre tus carpetas en segundos.",
    tip: "Elige siempre unidad SSD (mínimo 256 GB; 512 GB es ideal si guardas fotos, videos o programas grandes).",
  },
  {
    id: "gpu",
    name: "Tarjeta gráfica (GPU)",
    shortName: "GPU",
    summary: "Es la encargada de dibujar todo lo que ves en pantalla: ventanas, videos, animaciones y gráficos 3D.",
    mainFunction: "Procesar imágenes, efectos visuales y modelos tridimensionales con fluidez.",
    everydayExample: "Es como un ilustrador especializado: el procesador dirige, pero la GPU dibuja escenas complejas a toda velocidad.",
    tip: "Si solo estudias o trabajas en oficina, los gráficos integrados bastan. Para videojuegos, 3D o video pesado conviene una GPU dedicada.",
  },
  {
    id: "motherboard",
    name: "Tarjeta madre",
    shortName: "Tarjeta madre",
    summary: "Es la placa principal que conecta y comunica a todos los componentes de la computadora.",
    mainFunction: "Permitir que el procesador, la RAM, el almacenamiento y los puertos trabajen coordinados como un solo equipo.",
    everydayExample: "Es como las calles y avenidas de una ciudad: sin ellas, la electricidad y los mensajes no podrían llegar de un lugar a otro.",
    tip: "También define cuántos puertos USB tienes y si podrás ampliar memoria o almacenamiento en el futuro.",
  },
  {
    id: "battery",
    name: "Batería",
    shortName: "Batería",
    summary: "Almacena la energía eléctrica que te permite usar tu portátil lejos de un enchufe.",
    mainFunction: "Dar autonomía de varias horas para estudiar, viajar o trabajar desde cualquier lugar.",
    everydayExample: "Es como un termo de energía portátil: su duración depende tanto de su tamaño como de qué tan exigentes sean las apps que usas.",
    tip: "Bajar ligeramente el brillo de pantalla y cerrar pestañas que no usas alarga varias horas cada carga.",
  },
  {
    id: "cooling",
    name: "Sistema de refrigeración",
    shortName: "Refrigeración",
    summary: "Conjunto de ventiladores y conductos metálicos que disipan el calor que generan los componentes.",
    mainFunction: "Mantener una temperatura segura para que tu computadora no pierda velocidad ni se dañe.",
    everydayExample: "Es como la ventilación de un coche: cuando sube una pendiente pesada, necesita enfriar el motor para seguir rindiendo bien.",
    tip: "Evita usar tu portátil sobre cobijas o camas blandas que tapen las rejillas de aire.",
  },
];

export const DID_YOU_KNOW_FACTS = [
  {
    title: "La RAM se vacía al apagar el equipo",
    text: "La memoria RAM solo guarda lo que usas en el momento. Por eso siempre conviene guardar tus documentos en el almacenamiento SSD antes de cerrar.",
  },
  {
    title: "Un SSD puede acelerar una laptop hasta 5 veces",
    text: "Cambiar un disco mecánico antiguo por un SSD reduce el encendido de más de un minuto a menos de 15 segundos.",
  },
  {
    title: "Más núcleos ayudan a hacer varias tareas",
    text: "Un procesador moderno divide el trabajo en varios núcleos, como si varios asistentes trabajaran en equipo dentro de un mismo chip.",
  },
  {
    title: "El calor frena la velocidad",
    text: "Si una computadora se calienta demasiado, reduce automáticamente su potencia para protegerse. Mantener libres sus ventilas ayuda a que siga rápida.",
  },
];

export type BuilderCategoryId = "type" | "cpu" | "ram" | "ssd" | "gpu";

export interface BuilderOption {
  id: string;
  name: string;
  specs: string;
  level: "Esencial" | "Equilibrado" | "Potente";
  explanation: string;
  score: number;
}

export interface BuilderCategory {
  id: BuilderCategoryId;
  title: string;
  shortTitle: string;
  helper: string;
  options: BuilderOption[];
}

export const BUILDER_CATEGORIES: BuilderCategory[] = [
  {
    id: "type",
    title: "Tipo de computadora",
    shortTitle: "Equipo",
    helper: "Define si priorizas movilidad para llevarla contigo o espacio fijo con fácil ampliación.",
    options: [
      { id: "laptop-ligera", name: "Portátil ligera (13\"–14\")", specs: "Ligera y batería larga", level: "Esencial", explanation: "Muy cómoda para mochila, clases y trabajo en movimiento.", score: 1 },
      { id: "laptop-versatil", name: "Portátil versátil (15\"–16\")", specs: "Pantalla amplia y balance", level: "Equilibrado", explanation: "Combina pantalla cómoda con facilidad para moverla cuando lo necesitas.", score: 2 },
      { id: "escritorio", name: "Computadora de escritorio", specs: "Máxima ventilación y expansión", level: "Potente", explanation: "Ideal si trabajas siempre en un mismo lugar y buscas potencia y fácil actualización.", score: 3 },
    ],
  },
  {
    id: "cpu",
    title: "Procesador (CPU)",
    shortTitle: "Procesador",
    helper: "El cerebro que marca la agilidad general al abrir y usar tus programas.",
    options: [
      { id: "cpu-basico", name: "Core i3 / Ryzen 3", specs: "Uso diario y estudio", level: "Esencial", explanation: "Ideal para documentos, navegación, clases virtuales y tareas cotidianas.", score: 1 },
      { id: "cpu-medio", name: "Core i5 / Ryzen 5", specs: "Multitarea fluida", level: "Equilibrado", explanation: "El punto dulce para oficina avanzada, programación y diseño ligero.", score: 2 },
      { id: "cpu-alto", name: "Core i7 / Ryzen 7", specs: "Alto rendimiento", level: "Potente", explanation: "Pensado para edición de video, modelado 3D y programas muy exigentes.", score: 3 },
    ],
  },
  {
    id: "ram",
    title: "Memoria RAM",
    shortTitle: "RAM",
    helper: "Tu mesa de trabajo temporal para mantener varias aplicaciones abiertas sin trabas.",
    options: [
      { id: "ram-8", name: "8 GB de RAM", specs: "Tareas esenciales", level: "Esencial", explanation: "Suficiente para navegar, estudiar y usar programas de oficina moderados.", score: 1 },
      { id: "ram-16", name: "16 GB de RAM", specs: "Multitarea cómoda", level: "Equilibrado", explanation: "Recomendada para trabajar con muchas pestañas, diseño o código con fluidez.", score: 2 },
      { id: "ram-32", name: "32 GB de RAM", specs: "Proyectos pesados", level: "Potente", explanation: "Ideal para video en 4K, arquitectura 3D y simulaciones exigentes.", score: 3 },
    ],
  },
  {
    id: "ssd",
    title: "Almacenamiento (SSD)",
    shortTitle: "Almacenamiento",
    helper: "El espacio rápido donde viven tu sistema operativo, aplicaciones y archivos.",
    options: [
      { id: "ssd-256", name: "256 GB SSD", specs: "Documentos y nube", level: "Esencial", explanation: "Buena opción si guardas la mayoría de tus archivos en la nube.", score: 1 },
      { id: "ssd-512", name: "512 GB SSD NVMe", specs: "Espacio equilibrado", level: "Equilibrado", explanation: "Da margen cómodo para programas, fotos, tareas y proyectos.", score: 2 },
      { id: "ssd-1000", name: "1 TB SSD NVMe", specs: "Amplia capacidad", level: "Potente", explanation: "Espacio generoso para videos pesados, bibliotecas de juegos o archivos 3D.", score: 3 },
    ],
  },
  {
    id: "gpu",
    title: "Tarjeta gráfica (GPU)",
    shortTitle: "Gráficos",
    helper: "Se encarga de lo visual: desde presentaciones hasta videojuegos y 3D.",
    options: [
      { id: "gpu-integrada", name: "Gráficos integrados", specs: "Ahorro y buena batería", level: "Esencial", explanation: "Perfecta para estudio, oficina, videos en streaming y diseño ligero.", score: 1 },
      { id: "gpu-intermedia", name: "Gráfica dedicada intermedia", specs: "Diseño, video y juegos HD", level: "Equilibrado", explanation: "Acelera edición multimedia y permite disfrutar videojuegos actuales con fluidez.", score: 2 },
      { id: "gpu-avanzada", name: "Gráfica dedicada avanzada", specs: "3D profesional y 4K", level: "Potente", explanation: "Brinda potencia especializada para renderizado 3D, arquitectura y juegos exigentes.", score: 3 },
    ],
  },
];

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q-ram",
    question: "Si sueles abrir muchas pestañas del navegador, un documento y una videollamada a la vez, ¿qué componente te ayuda más a evitar lentitud?",
    options: ["La memoria RAM", "La cámara web", "La batería", "El teclado"],
    correctIndex: 0,
    explanation: "La memoria RAM funciona como tu escritorio de trabajo: entre más amplia sea, más programas pueden permanecer abiertos al mismo tiempo con fluidez.",
  },
  {
    id: "q-ssd",
    question: "¿Qué ventaja principal ofrece una unidad de almacenamiento SSD frente a un disco antiguo?",
    options: [
      "Hace que la pantalla sea más grande",
      "Enciende la computadora y abre tus archivos mucho más rápido",
      "Reemplaza la conexión a internet",
      "Elimina la necesidad de batería",
    ],
    correctIndex: 1,
    explanation: "Los SSD no tienen piezas móviles, por lo que leen y guardan datos en segundos, agilizando el encendido y la apertura de aplicaciones.",
  },
  {
    id: "q-gpu",
    question: "¿En cuál de estas actividades es realmente importante contar con una tarjeta gráfica dedicada?",
    options: [
      "Escribir ensayos en Word",
      "Revisar el correo electrónico",
      "Modelado 3D, edición de video avanzada o videojuegos modernos",
      "Escuchar música en línea",
    ],
    correctIndex: 2,
    explanation: "Las tarjetas gráficas dedicadas aceleran escenas 3D, efectos de video y videojuegos; para estudio u oficina bastan los gráficos integrados.",
  },
  {
    id: "q-motherboard",
    question: "¿Cuál es el papel principal de la tarjeta madre?",
    options: [
      "Enfriar el equipo con aire frío",
      "Conectar y comunicar entre sí a todos los componentes",
      "Almacenar energía cuando no hay electricidad",
      "Aumentar el volumen de los altavoces",
    ],
    correctIndex: 1,
    explanation: "La tarjeta madre enlaza el procesador, la RAM, el almacenamiento y los puertos para que trabajen juntos de forma coordinada.",
  },
  {
    id: "q-cooling",
    question: "¿Por qué conviene usar tu laptop sobre una superficie firme en lugar de una cobija blanda?",
    options: [
      "Para que el teclado brille más",
      "Para no bloquear el sistema de refrigeración y evitar sobrecalentamiento",
      "Porque la batería no carga sobre telas",
      "Para aumentar los gigabytes del SSD",
    ],
    correctIndex: 1,
    explanation: "Las telas pueden tapar las rejillas de ventilación. Cuando el calor no sale bien, el equipo reduce su velocidad para protegerse.",
  },
];