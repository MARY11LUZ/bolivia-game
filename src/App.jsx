import React, { useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import Scene3D from './components/Scene3D'
import HUD from './components/HUD'
import './styles/App.css'

function App() {
  const [gameState, setGameState] = useState({
    money: 100,
    hunger: 100,
    hour: 8,
    day: 1,
    location: '🎯 El Prado',
    working: false,
    shopping: false,
    danger: false,
    reputation: 0,
    inventory: [],
  })

  // Ciclo día/noche cada 3 segundos = 1 hora del juego
  useEffect(() => {
    const interval = setInterval(() => {
      setGameState(prev => {
        let newHour = prev.hour + 1
        let newDay = prev.day
        
        if (newHour >= 24) {
          newHour = 0
          newDay = prev.day + 1
        }
        
        // Peligro de noche: 20:00 a 06:00
        const isDanger = newHour >= 20 || newHour < 6
        
        // Hambre baja constantemente
        const newHunger = Math.max(0, prev.hunger - 5)
        
        return { 
          ...prev, 
          hour: newHour,
          day: newDay,
          danger: isDanger, 
          hunger: newHunger
        }
      })
    }, 3000) // 3 segundos = 1 hora del juego

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="app-container">
      <Canvas 
        camera={{ position: [0, 5, 15], fov: 60 }}
        style={{ width: '100%', height: '100%' }}
      >
        <Scene3D gameState={gameState} />
      </Canvas>
      <HUD gameState={gameState} setGameState={setGameState} />
    </div>
  )
}

export default App
