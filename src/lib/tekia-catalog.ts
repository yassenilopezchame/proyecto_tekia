export interface TekiaComputer {
  id: string;
  name: string;
  brand: string;
  category: string;
  priceMxn: number;
  processor: string;
  processorTier: 1 | 2 | 3 | 4;
  ramGb: number;
  storage: string;
  storageGb: number;
  gpu: string;
  dedicatedGpu: boolean;
  screen: string;
  screenInches: number;
  batteryHours: number;
  weightKg: number;
  upgradeable: boolean;
  summary: string;
  bestFor: string[];
  scores: {
    performance: number;
    portability: number;
    battery: number;
    value: number;
  };
}

export const TEKIA_CATALOG: TekiaComputer[] = [
  {
    id: "acer-aspire-3-go",
    name: "Acer Aspire Go 15",
    brand: "Acer",
    category: "Estudio y uso diario",
    priceMxn: 7490,
    processor: "Intel Core i3-N305 (8 núcleos)",
    processorTier: 1,
    ramGb: 8,
    storage: "256 GB SSD",
    storageGb: 256,
    gpu: "Gráficos integrados Intel UHD",
    dedicatedGpu: false,
    screen: '15.6" Full HD antirreflejo',
    screenInches: 15.6,
    batteryHours: 9,
    weightKg: 1.75,
    upgradeable: false,
    summary: "Ideal para tareas escolares, navegación con varias pestañas y videollamadas fluidas sin gastar de más.",
    bestFor: ["estudio", "general", "oficina"],
    scores: { performance: 55, portability: 72, battery: 78, value: 94 },
  },
  {
    id: "lenovo-ideapad-slim-3",
    name: "Lenovo IdeaPad Slim 3",
    brand: "Lenovo",
    category: "Oficina y estudio",
    priceMxn: 10990,
    processor: "AMD Ryzen 5 7520U",
    processorTier: 2,
    ramGb: 16,
    storage: "512 GB SSD NVMe",
    storageGb: 512,
    gpu: "AMD Radeon 610M integrada",
    dedicatedGpu: false,
    screen: '15.6" Full HD',
    screenInches: 15.6,
    batteryHours: 10,
    weightKg: 1.62,
    upgradeable: true,
    summary: "Equilibrio confiable con 16 GB de RAM para abrir documentos, hojas de cálculo y clases en línea al mismo tiempo.",
    bestFor: ["estudio", "oficina", "general"],
    scores: { performance: 72, portability: 78, battery: 82, value: 92 },
  },
  {
    id: "asus-zenbook-14-oled",
    name: "ASUS Zenbook 14",
    brand: "ASUS",
    category: "Ultraligera y versátil",
    priceMxn: 16490,
    processor: "Intel Core Ultra 5 125H",
    processorTier: 3,
    ramGb: 16,
    storage: "512 GB SSD NVMe",
    storageGb: 512,
    gpu: "Intel Arc integrada",
    dedicatedGpu: false,
    screen: '14" OLED Full HD+',
    screenInches: 14,
    batteryHours: 14,
    weightKg: 1.22,
    upgradeable: false,
    summary: "Muy ligera, silenciosa y con pantalla nítida; excelente para llevar todos los días a clases, oficina o cafés.",
    bestFor: ["estudio", "oficina", "programacion", "diseno"],
    scores: { performance: 82, portability: 96, battery: 95, value: 86 },
  },
  {
    id: "hp-pavilion-plus-16",
    name: "HP Pavilion Plus 16",
    brand: "HP",
    category: "Productividad y programación",
    priceMxn: 17990,
    processor: "AMD Ryzen 7 7840U",
    processorTier: 3,
    ramGb: 16,
    storage: "1 TB SSD NVMe",
    storageGb: 1024,
    gpu: "AMD Radeon 780M integrada",
    dedicatedGpu: false,
    screen: '16" 2.5K IPS',
    screenInches: 16,
    batteryHours: 11,
    weightKg: 1.85,
    upgradeable: true,
    summary: "Pantalla amplia, gran almacenamiento y procesador rápido para programar, analizar datos y editar imágenes.",
    bestFor: ["programacion", "oficina", "diseno", "estudio"],
    scores: { performance: 86, portability: 68, battery: 84, value: 88 },
  },
  {
    id: "macbook-air-m3-13",
    name: "MacBook Air 13 M3",
    brand: "Apple",
    category: "Movilidad y diseño",
    priceMxn: 22990,
    processor: "Apple M3 (8 núcleos)",
    processorTier: 3,
    ramGb: 16,
    storage: "512 GB SSD",
    storageGb: 512,
    gpu: "GPU Apple de 10 núcleos",
    dedicatedGpu: false,
    screen: '13.6" Liquid Retina',
    screenInches: 13.6,
    batteryHours: 16,
    weightKg: 1.24,
    upgradeable: false,
    summary: "Batería para toda la jornada, diseño ultradelgado y respuesta inmediata para diseño gráfico y programación.",
    bestFor: ["diseno", "programacion", "oficina", "estudio"],
    scores: { performance: 88, portability: 97, battery: 98, value: 78 },
  },
  {
    id: "lenovo-loq-15-rtx",
    name: "Lenovo LOQ 15 RTX",
    brand: "Lenovo",
    category: "Potencia y gráficos dedicados",
    priceMxn: 21490,
    processor: "Intel Core i7-13650HX",
    processorTier: 4,
    ramGb: 16,
    storage: "512 GB SSD NVMe",
    storageGb: 512,
    gpu: "NVIDIA GeForce RTX 4050 (6 GB)",
    dedicatedGpu: true,
    screen: '15.6" Full HD 144 Hz',
    screenInches: 15.6,
    batteryHours: 6,
    weightKg: 2.38,
    upgradeable: true,
    summary: "Pensada para videojuegos modernos, edición de video y programas 3D gracias a su tarjeta gráfica dedicada y fácil ampliación.",
    bestFor: ["videojuegos", "video", "arquitectura", "programacion"],
    scores: { performance: 93, portability: 52, battery: 56, value: 90 },
  },
  {
    id: "asus-tuf-a16-rtx",
    name: "ASUS TUF Gaming A16",
    brand: "ASUS",
    category: "Alto rendimiento y 3D",
    priceMxn: 28990,
    processor: "AMD Ryzen 7 8845HS",
    processorTier: 4,
    ramGb: 32,
    storage: "1 TB SSD NVMe",
    storageGb: 1024,
    gpu: "NVIDIA GeForce RTX 4060 (8 GB)",
    dedicatedGpu: true,
    screen: '16" Full HD+ 165 Hz',
    screenInches: 16,
    batteryHours: 8,
    weightKg: 2.2,
    upgradeable: true,
    summary: "Con 32 GB de RAM y gráficos dedicados potentes, responde con soltura en AutoCAD, Revit, Blender, Premiere y juegos exigentes.",
    bestFor: ["arquitectura", "video", "videojuegos", "diseno"],
    scores: { performance: 97, portability: 56, battery: 68, value: 84 },
  },
  {
    id: "dell-xps-15-creator",
    name: "Dell XPS 15 Creator",
    brand: "Dell",
    category: "Estación creativa profesional",
    priceMxn: 34490,
    processor: "Intel Core i7-13700H",
    processorTier: 4,
    ramGb: 32,
    storage: "1 TB SSD NVMe",
    storageGb: 1024,
    gpu: "NVIDIA GeForce RTX 4060 (8 GB)",
    dedicatedGpu: true,
    screen: '15.6" OLED 3.5K táctil',
    screenInches: 15.6,
    batteryHours: 10,
    weightKg: 1.92,
    upgradeable: true,
    summary: "Pantalla de precisión de color, cuerpo elegante y potencia de sobra para video 4K, arquitectura 3D y diseño profesional.",
    bestFor: ["video", "arquitectura", "diseno", "programacion"],
    scores: { performance: 96, portability: 74, battery: 78, value: 76 },
  },
];

export function formatMxn(amount: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getComputerById(id: string): TekiaComputer | undefined {
  return TEKIA_CATALOG.find((item) => item.id === id);
}

export function hasAdvantage(selfValue: number, otherValue: number, higherWins: boolean): boolean {
  if (selfValue === otherValue) return false;
  return higherWins ? selfValue > otherValue : selfValue < otherValue;
}