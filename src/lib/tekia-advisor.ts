import { TEKIA_CATALOG, formatMxn, type TekiaComputer } from "@/lib/tekia-catalog";

export type UseCaseId =
  | "estudio"
  | "oficina"
  | "programacion"
  | "diseno"
  | "arquitectura"
  | "video"
  | "videojuegos"
  | "general";

export interface AdvisorAnswers {
  useCase: UseCaseId;
  activities: string[];
  otherActivities: string;
  budgetMxn: number;
  budgetPresetLabel: string;
  priorities: string[];
}

export interface RecommendedSpec {
  label: string;
  termKey: "cpu" | "ram" | "ssd" | "gpu";
  value: string;
  why: string;
}

export interface AdvisorRecommendation {
  profileTitle: string;
  profileSummary: string;
  specs: RecommendedSpec[];
  computers: TekiaComputer[];
  budgetNote?: string;
  prioritize: string[];
  notEssential: string[];
}

export const USE_CASES: Array<{ id: UseCaseId; label: string; hint: string }> = [
  { id: "estudio", label: "Estudiar y realizar tareas", hint: "Investigación, documentos, presentaciones y clases en línea." },
  { id: "oficina", label: "Trabajar y realizar actividades de oficina", hint: "Hojas de cálculo, correo, videollamadas y multitarea diaria." },
  { id: "programacion", label: "Programar y desarrollar software", hint: "Editores de código, servidores locales y pruebas de proyectos." },
  { id: "diseno", label: "Diseño gráfico y edición de imágenes", hint: "Ilustración, retoque fotográfico y color fiel en pantalla." },
  { id: "arquitectura", label: "Arquitectura, ingeniería y modelado 3D", hint: "Planos CAD, modelado tridimensional y renderizado." },
  { id: "video", label: "Edición de video y contenido multimedia", hint: "Líneas de tiempo en alta resolución, efectos y exportación." },
  { id: "videojuegos", label: "Videojuegos", hint: "Gráficos fluidos, buena refrigeración y pantalla veloz." },
  { id: "general", label: "Uso general y entretenimiento", hint: "Navegar, ver series, trámites y actividades del día a día." },
];

export const ACTIVITY_OPTIONS = [
  "Microsoft Office",
  "Navegadores y videollamadas",
  "Visual Studio Code y herramientas de programación",
  "Photoshop e Illustrator",
  "AutoCAD y Revit",
  "Blender y programas 3D",
  "Premiere Pro y edición de video",
  "Videojuegos",
  "Otros",
] as const;

export const BUDGET_PRESETS = [
  { label: "Menos de $8,000", amount: 7800 },
  { label: "$8,000 a $12,000", amount: 11500 },
  { label: "$12,000 a $18,000", amount: 17500 },
  { label: "$18,000 a $25,000", amount: 23500 },
  { label: "Más de $25,000", amount: 35000 },
] as const;

export const PRIORITY_OPTIONS = [
  "Que sea ligera y fácil de transportar",
  "Que tenga buena duración de batería",
  "Que sea rápida y tenga buen rendimiento",
  "Que tenga una pantalla grande",
  "Que permita ejecutar programas exigentes",
  "Que pueda actualizarse en el futuro",
] as const;

const HEAVY_USES = new Set<UseCaseId>(["arquitectura", "video", "videojuegos"]);
const HEAVY_ACTIVITIES = new Set([
  "AutoCAD y Revit",
  "Blender y programas 3D",
  "Premiere Pro y edición de video",
  "Videojuegos",
]);

export function buildRecommendation(answers: AdvisorAnswers): AdvisorRecommendation {
  const needsDedicatedGpu =
    HEAVY_USES.has(answers.useCase) ||
    answers.activities.some((a) => HEAVY_ACTIVITIES.has(a)) ||
    answers.priorities.includes("Que permita ejecutar programas exigentes");
  const needsMediumPower =
    answers.useCase === "programacion" ||
    answers.useCase === "diseno" ||
    answers.activities.includes("Photoshop e Illustrator") ||
    answers.activities.includes("Visual Studio Code y herramientas de programación");

  const profileMap: Record<UseCaseId, { title: string; summary: string }> = {
    estudio: { title: "Perfil Estudiante Ágil", summary: "Necesitas una computadora confiable, rápida al encender y cómoda para llevar a clases o trabajar desde casa." },
    oficina: { title: "Perfil Productividad y Oficina", summary: "Tu prioridad es trabajar con fluidez en documentos, correos y videollamadas sin trabas ni lentitud." },
    programacion: { title: "Perfil Desarrollo y Código", summary: "Te conviene buena memoria RAM y un procesador ágil para compilar proyectos y usar varias herramientas a la vez." },
    diseno: { title: "Perfil Creativo Visual", summary: "Una pantalla de buena calidad y suficiente memoria harán que editar imágenes e ilustraciones sea cómodo y fluido." },
    arquitectura: { title: "Perfil Ingeniería y 3D", summary: "Tus programas requieren fuerza de procesamiento y una tarjeta gráfica dedicada para mover planos y modelos 3D." },
    video: { title: "Perfil Edición Multimedia", summary: "Editar video demanda buen procesador, almacenamiento veloz y apoyo gráfico para exportar sin esperas largas." },
    videojuegos: { title: "Perfil Gamer Equilibrado", summary: "La pieza clave es la tarjeta gráfica dedicada junto con buena ventilación para jugar con fluidez." },
    general: { title: "Perfil Uso Diario Práctico", summary: "Una computadora sencilla, veloz con disco SSD y de buen precio cubrirá perfectamente tu día a día." },
  };

  const specs: RecommendedSpec[] = needsDedicatedGpu
    ? [
        { label: "Procesador (CPU)", termKey: "cpu", value: "Intel Core i7 o AMD Ryzen 7", why: "Maneja cálculos complejos, exportación de video y escenas 3D sin alentarse." },
        { label: "Memoria RAM", termKey: "ram", value: "16 GB mínimo (ideal 32 GB)", why: "Evita que los programas pesados se cierren o se congelen al abrir archivos grandes." },
        { label: "Almacenamiento (SSD)", termKey: "ssd", value: "512 GB a 1 TB SSD NVMe", why: "Guarda proyectos pesados y abre tus aplicaciones en pocos segundos." },
        { label: "Tarjeta gráfica (GPU)", termKey: "gpu", value: "Dedicada (ej. NVIDIA RTX 4050 o superior)", why: "Procesa gráficos 3D, efectos de video y videojuegos de forma especializada." },
      ]
    : needsMediumPower
      ? [
          { label: "Procesador (CPU)", termKey: "cpu", value: "Intel Core i5 / Core Ultra 5, Ryzen 5/7 o Apple M3", why: "Mantiene fluida la edición de imágenes, el código y varias aplicaciones abiertas." },
          { label: "Memoria RAM", termKey: "ram", value: "16 GB de RAM", why: "Te permite trabajar con navegador, diseño o editor de código a la vez sin lentitud." },
          { label: "Almacenamiento (SSD)", termKey: "ssd", value: "512 GB SSD o 1 TB SSD", why: "Acelera el inicio del sistema y da espacio amplio para tus proyectos." },
          { label: "Tarjeta gráfica (GPU)", termKey: "gpu", value: "Integrada moderna (Intel Arc, Radeon 780M o Apple M3)", why: "Ofrece buena potencia visual sin sumar peso extra ni consumir tanta batería." },
        ]
      : [
          { label: "Procesador (CPU)", termKey: "cpu", value: "Intel Core i3/i5 o AMD Ryzen 5", why: "Más que suficiente para navegar, hacer tareas, videollamadas y ofimática fluida." },
          { label: "Memoria RAM", termKey: "ram", value: "8 GB mínimo (recomendado 16 GB)", why: "Ayuda a que tengas varias pestañas, documentos y videollamadas abiertas con calma." },
          { label: "Almacenamiento (SSD)", termKey: "ssd", value: "256 GB a 512 GB SSD", why: "Hace que la computadora encienda rápido y guarde tus archivos con comodidad." },
          { label: "Tarjeta gráfica (GPU)", termKey: "gpu", value: "Gráficos integrados", why: "Incluidos en el procesador; ahorran dinero y batería porque no necesitas gráficos 3D pesados." },
        ];

  const scored = TEKIA_CATALOG.map((comp) => {
    let score = 0;
    if (comp.bestFor.includes(answers.useCase)) score += 35;
    if (needsDedicatedGpu && comp.dedicatedGpu) score += 28;
    if (!needsDedicatedGpu && !comp.dedicatedGpu) score += 12;
    if (answers.priorities.includes("Que sea ligera y fácil de transportar") && comp.weightKg <= 1.5) score += 14;
    if (answers.priorities.includes("Que tenga buena duración de batería") && comp.batteryHours >= 11) score += 14;
    if (answers.priorities.includes("Que sea rápida y tenga buen rendimiento") && comp.scores.performance >= 80) score += 12;
    if (answers.priorities.includes("Que tenga una pantalla grande") && comp.screenInches >= 15.6) score += 12;
    if (answers.priorities.includes("Que permita ejecutar programas exigentes") && comp.processorTier >= 3) score += 14;
    if (answers.priorities.includes("Que pueda actualizarse en el futuro") && comp.upgradeable) score += 12;

    const budgetLimit = answers.budgetMxn * 1.12;
    if (comp.priceMxn <= answers.budgetMxn) score += 25;
    else if (comp.priceMxn <= budgetLimit) score += 10;
    else score -= Math.min(40, Math.round((comp.priceMxn - answers.budgetMxn) / 500));

    return { comp, score };
  }).sort((a, b) => b.score - a.score);

  const computers = scored.slice(0, 3).map((item) => item.comp);
  const withinBudget = computers.some((c) => c.priceMxn <= answers.budgetMxn);
  const budgetNote = !withinBudget
    ? `Tu presupuesto de ${formatMxn(answers.budgetMxn)} es ajustado para las tareas elegidas; te mostramos las opciones más cercanas para que compares qué conviene ajustar.`
    : undefined;

  const prioritize = [
    "Unidad SSD para que el equipo encienda y abra programas rápido.",
    needsDedicatedGpu ? "Tarjeta gráfica dedicada y buen sistema de ventilación." : "Memoria RAM suficiente (16 GB si tu presupuesto lo permite) para trabajar sin pausas.",
    ...(answers.priorities.includes("Que sea ligera y fácil de transportar") ? ["Peso menor a 1.5 kg para cargarla con comodidad."] : []),
    ...(answers.priorities.includes("Que tenga buena duración de batería") ? ["Batería de 10 horas o más para no depender del cargador."] : []),
    ...(answers.priorities.includes("Que tenga una pantalla grande") ? ['Pantalla de 15.6" o 16" para leer y trabajar con más espacio visual.'] : []),
  ];

  const notEssential = needsDedicatedGpu
    ? ["Un diseño ultradelgado: los equipos potentes necesitan espacio para enfriarse bien.", "Batería de más de 14 horas: estos equipos rinden mejor conectados a la corriente."]
    : ["Tarjeta gráfica dedicada (gamer): sube el precio y el peso sin darte beneficios reales en tus tareas.", "32 GB de RAM o pantallas de 165 Hz: están pensadas para 3D extremo o videojuegos competitivos."];

  const profile = profileMap[answers.useCase];
  return {
    profileTitle: profile.title,
    profileSummary: profile.summary,
    specs,
    computers,
    ...(budgetNote ? { budgetNote } : {}),
    prioritize,
    notEssential,
  };
}