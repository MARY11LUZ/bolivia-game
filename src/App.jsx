import React, { useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import Scene3D from './components/Scene3D'
import HUD from './components/HUD'
import GameState from './systems/GameState'
import './styles/App.css'

function App() {
  const [gameState, setGameState] = useState({
    money: 100,
    hunger: 100,
    hour: 8,
    day: 1,
    location: 'ElPrado',
    working: false,
    shopping: false,
    danger: false,
    reputation: 0,
    inventory: [],
  })

  // Ciclo día/noche
  useEffect(() => {
    const interval = setInterval(() => {
      setGameState(prev => {
        let newHour = prev.hour + 1
        if (newHour >= 24) {
          newHour = 0
          return { ...prev, hour: newHour, day: prev.day + 1, hunger: Math.max(0, prev.hunger - 30) }
        }
        // Peligro de noche: 20:00 a 06:00
        const isDanger = newHour >= 20 || newHour < 6
        return { ...prev, hour: newHour, danger: isDanger, hunger: Math.max(0, prev.hunger - 5) }
      })
    }, 3000) // 3 segundos = 1 hora del juego

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="app-container">
      <Canvas camera={{ position: [0, 5, 10], fov: 60 }}>
        <Scene3D gameState={gameState} />
      </Canvas>
      <HUD gameState={gameState} setGameState={setGameState} />
    </div>
  )
}

export default App