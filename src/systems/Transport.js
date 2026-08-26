// Sistema de viajes y transporte
const TRANSPORT_OPTIONS = [
  {
    id: 'walk',
    name: 'Caminar',
    cost: 0,
    duration: 300000, // 5 min en tiempo real
    speed: 1,
    description: 'Camina por las calles de La Paz. Lento pero barato.',
  },
  {
    id: 'micro',
    name: 'Micro (Línea 10)',
    cost: 2.5,
    duration: 120000, // 2 min
    speed: 3,
    description: 'Microbús. Rápido pero atestado. Cobrador amable.',
    vehicle: 'micro',
  },
  {
    id: 'teleférico_rojo',
    name: 'Teleférico Línea Roja',
    cost: 3,
    duration: 90000, // 1.5 min
    speed: 4,
    description: 'Cable aéreo. Vista panorámica de toda La Paz.',
    vehicle: 'teleférico',
  },
  {
    id: 'teleférico_verde',
    name: 'Teleférico Línea Verde',
    cost: 3,
    duration: 90000,
    speed: 4,
    description: 'Cable aéreo verde. A zonas más altas.',
    vehicle: 'teleférico',
  },
  {
    id: 'taxi',
    name: 'Taxi Amarillo',
    cost: 5,
    duration: 100000,
    speed: 3.5,
    description: 'Taxi directo. Cómodo pero más caro.',
    vehicle: 'taxi',
  },
]

export const LOCATIONS = [
  { id: 'ElPrado', name: 'El Prado', coords: [0, 0, 0], description: 'Avenida ancha con parque. Edificios modernos.' },
  { id: 'PlazaSanFrancisco', name: 'Plaza San Francisco', coords: [-8, 2, -8], description: 'Iglesia histórica de piedra ocre.' },
  { id: 'CalleJaén', name: 'Calle Jaén', coords: [-5, 1, 5], description: 'Calle peatonal con sombrillas de colores.' },
  { id: 'TeleféricoRojo', name: 'Estación Teleférico Roja', coords: [8, 2, -5], description: 'Estructura moderna con cabina roja.' },
  { id: 'TeleféricoVerde', name: 'Estación Teleférico Verde', coords: [10, 5, 8], description: 'Cable verde, vista hacia El Alto.' },
  { id: 'MercadoLanza', name: 'Mercado Lanza', coords: [-10, 0, 0], description: 'Mercado colorido con puestos.' },
]

export default TRANSPORT_OPTIONS