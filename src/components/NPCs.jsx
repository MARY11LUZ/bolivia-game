import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import NPC from './NPC'

const NPC_DATA = [
  {
    id: 1,
    name: 'Doña Salteñera',
    position: [-5, 0, -5],
    color: '#FFB6C1',
    type: 'vendor',
    dialogues: [
      '¡COMPRA casera/o! ¡Salteñas calientitas con juguito!',
      'A 10 nomás joven. ¿Con picante o sin picante?',
    ],
  },
  {
    id: 2,
    name: 'Cobradora Micro',
    position: [5, 0, -3],
    color: '#87CEEB',
    type: 'transport',
    dialogues: [
      '¡Villa! ¡Villa! ¡Centro! ¡3 pesitos nomás!',
      '¡Atrás hay campo! ¡Apurece!',
      '¡Pasaje adelante! ¡No hay cambio!',
    ],
  },
  {
    id: 3,
    name: 'Chico Salchipapa',
    position: [3, 0, 5],
    color: '#FFD700',
    type: 'vendor',
    dialogues: [
      '¡HAY de 5 y 10 pesitos! ¡BIEN YAPADO!',
      '¿Mayonesa Kekup case?',
    ],
  },
  {
    id: 4,
    name: 'Doña del Sumo',
    position: [-3, 0, 3],
    color: '#FF6347',
    type: 'vendor',
    dialogues: [
      '¡Sumo fresquito casera! ¡De naranja y papaya!',
      'Con todo y sin azúcar 5 bs',
      'Para este calor es bueno hijito',
    ],
  },
  {
    id: 5,
    name: 'Doña del Huevito',
    position: [0, 0, -8],
    color: '#FFA500',
    type: 'vendor',
    dialogues: [
      '¡Huevito caliente casera! ¡Con su yajuita!',
      '8 bs el platito. ¿Con harto chuño o normal?',
      'Para el frío de la mañana es lo mejorcito',
    ],
  },
  {
    id: 6,
    name: 'Maleante',
    position: [7, 0, 0],
    color: '#333333',
    type: 'danger',
    dialogues: [
      '...',
      'Ya fue pe... dame tu tubo',
      'cómo es choquito ya sabes dame todo',
    ],
  },
]

function NPCs({ gameState }) {
  return (
    <group>
      {NPC_DATA.map(npc => (
        // Maleantes solo aparecen de noche
        (npc.type !== 'danger' || gameState.danger) && (
          <NPC key={npc.id} npc={npc} gameState={gameState} />
        )
      ))}
    </group>
  )
}

export default NPCs