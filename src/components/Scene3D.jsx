import React from 'react'
import { useFrame } from '@react-three/fiber'
import { Sky, Environment } from '@react-three/drei'
import Map from './map/Map'
import NPCs from './NPCs'

function Scene3D({ gameState }) {
  // Cambiar color del cielo según hora del día
  const getSkyColor = () => {
    const hour = gameState.hour
    if (hour >= 6 && hour < 8) return '#FFB6C1' // Amanecer
    if (hour >= 8 && hour < 18) return '#87CEEB' // Día
    if (hour >= 18 && hour < 20) return '#FF8C00' // Atardecer
    return '#1a1a2e' // Noche
  }

  const getSunIntensity = () => {
    const hour = gameState.hour
    if (hour >= 6 && hour < 8) return 0.3
    if (hour >= 8 && hour < 18) return 1
    if (hour >= 18 && hour < 20) return 0.5
    return 0.2
  }

  return (
    <>
      {/* Iluminación */}
      <ambientLight intensity={getSunIntensity()} />
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={getSunIntensity()} 
        shadow-mapSize={1024}
      />
      <pointLight position={[0, 5, 0]} intensity={0.3} />
      
      {/* Ambiente */}
      <Environment preset="sunset" />
      
      {/* Mapa de La Paz */}
      <Map gameState={gameState} />
      
      {/* NPCs */}
      <NPCs gameState={gameState} />
    </>
  )
}

export default Scene3D
