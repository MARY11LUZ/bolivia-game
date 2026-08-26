// Datos de trabajos disponibles en La Paz
const JOBS = {
  saltenera: {
    name: 'Vendedor de Salteñas',
    pay: 80,
    duration: 120000, // 2 minutos en tiempo real
    requirement: null,
    description: 'Vende salteñas en la plaza. Atiende clientes rápido.',
    minigame: 'vendor',
  },
  taxista: {
    name: 'Taxista',
    pay: 120,
    duration: 180000, // 3 minutos
    requirement: { item: 'Licencia', cost: 50 },
    description: 'Maneja taxi por la ciudad. Evita baches y tráfico.',
    minigame: 'taxi',
  },
  repartidor: {
    name: 'Repartidor en Bici',
    pay: 100,
    duration: 150000, // 2.5 minutos
    requirement: { item: 'Bici', cost: 200 },
    description: 'Reparte paquetes en La Paz. Rápido en laderas.',
    minigame: 'delivery',
  },
}

export default JOBS