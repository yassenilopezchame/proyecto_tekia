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
  alternatives: Array<{ computer: TekiaComputer; limitations: string[] }>;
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
  const other = answers.activities.includes("Otros") ? answers.otherActivities.toLowerCase() : "";
  const knownHeavy = /autocad|revit|blender|premiere|after effects|3d|videojuegos|edici[oó]n de video/.test(other);
  const knownMedium = /photoshop|illustrator|programaci[oó]n|visual studio|matlab|edici[oó]n de audio/.test(other);
  const knownBasic = /canva|office|word|excel|powerpoint|navega|videollamada|contabilidad/.test(other);
  const unverifiedActivities = Boolean(other.trim()) && !knownHeavy && !knownMedium && !knownBasic;
  const needsDedicatedGpu =
    HEAVY_USES.has(answers.useCase) ||
    answers.activities.some((a) => HEAVY_ACTIVITIES.has(a)) ||
    knownHeavy;
  const needsMediumPower =
    answers.useCase === "programacion" ||
    answers.useCase === "diseno" ||
    answers.activities.includes("Photoshop e Illustrator") ||
    answers.activities.includes("Visual Studio Code y herramientas de programación") ||
    knownMedium ||
    answers.priorities.includes("Que permita ejecutar programas exigentes");

  const minimumRam = needsDedicatedGpu || needsMediumPower ? 16 : 8;
  const minimumTier = needsDedicatedGpu || answers.priorities.includes("Que permita ejecutar programas exigentes") ? 3 : needsMediumPower ? 2 : 1;
  const limitationsFor = (computer: TekiaComputer): string[] => {
    const limitations: string[] = [];
    if (computer.ramGb < minimumRam) limitations.push(`Tiene ${computer.ramGb} GB de RAM; tus actividades requieren al menos ${minimumRam} GB.`);
    if ((needsDedicatedGpu || needsMediumPower) && computer.storageGb < 512) limitations.push(`Tiene ${computer.storageGb} GB de almacenamiento; se recomiendan al menos 512 GB para tus proyectos.`);
    if (computer.processorTier < minimumTier) limitations.push("El procesador no alcanza la potencia necesaria para las actividades seleccionadas.");
    if (needsDedicatedGpu && !computer.dedicatedGpu) limitations.push("No tiene tarjeta gráfica dedicada: no es adecuada para los programas 3D, edición de video o videojuegos seleccionados.");
    if (answers.priorities.includes("Que sea ligera y fácil de transportar") && computer.weightKg > 1.5) limitations.push(`Pesa ${computer.weightKg} kg; supera el objetivo de 1.5 kg para transportarla fácilmente.`);
    if (answers.priorities.includes("Que tenga buena duración de batería") && computer.batteryHours < 10) limitations.push(`Su batería de referencia es de ${computer.batteryHours} horas, inferior al objetivo de 10 horas.`);
    if (answers.priorities.includes("Que sea rápida y tenga buen rendimiento") && computer.scores.performance < 80) limitations.push("Su rendimiento de referencia es inferior al nivel recomendado para tu prioridad de rapidez.");
    if (answers.priorities.includes("Que tenga una pantalla grande") && computer.screenInches < 15.6) limitations.push(`Su pantalla de ${computer.screenInches} pulgadas es menor que el objetivo de 15.6 pulgadas.`);
    if (answers.priorities.includes("Que pueda actualizarse en el futuro") && !computer.upgradeable) limitations.push("El catálogo no indica posibilidad de ampliación futura.");
    if (unverifiedActivities) limitations.push(`No podemos confirmar en este catálogo la compatibilidad con «${answers.otherActivities.trim()}»; verifica sus requisitos oficiales antes de comprar.`);
    return limitations;
  };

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

  const affordable = TEKIA_CATALOG
    .filter((computer) => Number.isFinite(answers.budgetMxn) && computer.priceMxn <= answers.budgetMxn)
    .sort((a, b) => a.priceMxn - b.priceMxn);
  const suitable = TEKIA_CATALOG.filter((computer) => limitationsFor(computer).length === 0);
  const computers = affordable.filter((computer) => limitationsFor(computer).length === 0).slice(0, 3);
  const alternatives = computers.length === 0
    ? affordable.map((computer) => ({ computer, limitations: limitationsFor(computer) }))
      .sort((a, b) => a.limitations.length - b.limitations.length || a.computer.priceMxn - b.computer.priceMxn)
      .slice(0, 3)
    : [];
  const costDrivers = [
    ...(needsDedicatedGpu ? ["la tarjeta gráfica dedicada para 3D, video o videojuegos"] : []),
    ...(minimumRam === 16 ? ["los 16 GB de RAM y el procesador para programas exigentes"] : []),
    ...answers.priorities.filter((priority) => priority !== "Que permita ejecutar programas exigentes"),
  ];
  const cheapestSuitable = [...suitable].sort((a, b) => a.priceMxn - b.priceMxn)[0];
  const budgetNote = computers.length === 0
    ? unverifiedActivities
      ? `No podemos confirmar una opción adecuada para todos los programas indicados. ${alternatives.length ? "Las alternativas están dentro de tu presupuesto, pero su compatibilidad no está verificada." : "Además, no hay equipos en el catálogo dentro de tu presupuesto."}`
      : `No hay una computadora adecuada en el catálogo dentro de tu presupuesto de ${formatMxn(answers.budgetMxn)} MXN.${cheapestSuitable ? ` La opción que cumple tus requisitos parte de ${formatMxn(cheapestSuitable.priceMxn)} MXN, por lo que tu presupuesto es ajustado.` : " Ningún equipo del catálogo reúne todos los requisitos seleccionados."}${costDrivers.length ? ` Las características que restringen las opciones y pueden elevar el costo son: ${costDrivers.join("; ")}.` : " El precio del equipo más económico del catálogo supera tu límite."} ${alternatives.length ? "Las alternativas siguientes respetan tu límite, pero requieren aceptar las limitaciones indicadas; no cumplen todos tus requisitos." : "No mostramos equipos que excedan tu límite. Puedes ajustar tus requisitos o tu presupuesto."}`
    : undefined;

  const prioritize = [
    "Unidad SSD para que el equipo encienda y abra programas rápido.",
    needsDedicatedGpu ? "Tarjeta gráfica dedicada y buen sistema de ventilación." : "Memoria RAM suficiente (16 GB si tu presupuesto lo permite) para trabajar sin pausas.",
    ...(answers.priorities.includes("Que sea ligera y fácil de transportar") ? ["Peso de 1.5 kg o menos para cargarla con comodidad."] : []),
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
    alternatives,
    ...(budgetNote ? { budgetNote } : {}),
    prioritize,
    notEssential,
  };
}