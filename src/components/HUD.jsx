import React from 'react'
import '../styles/HUD.css'

function HUD({ gameState, setGameState }) {
  const formatHour = (hour) => {
    return `${String(hour).padStart(2, '0')}:00`
  }

  const getDayPeriod = (hour) => {
    if (hour >= 6 && hour < 12) return '🌅 Mañana'
    if (hour >= 12 && hour < 18) return '☀️ Tarde'
    if (hour >= 18 && hour < 21) return '🌆 Atardecer'
    return '🌙 Noche'
  }

  const isDanger = gameState.hour >= 20 || gameState.hour < 6

  return (
    <div className="hud">
      {/* Top Left - Money & Status */}
      <div className="hud-section top-left">
        <div className="money-display">
          💰 {gameState.money} Bs
        </div>
        <div className="reputation">
          ⭐ Reputación: {gameState.reputation}
        </div>
      </div>

      {/* Top Center - Time & Weather */}
      <div className="hud-section top-center">
        <div className="time-display">
          {formatHour(gameState.hour)} - Día {gameState.day}
        </div>
        <div className="period">
          {getDayPeriod(gameState.hour)}
        </div>
        {isDanger && <div className="danger-warning">⚠️ ¡PELIGRO! Maleantes en la calle</div>}
      </div>

      {/* Top Right - Hunger Bar */}
      <div className="hud-section top-right">
        <div className="hunger-bar">
          <div className="hunger-label">Hambre</div>
          <div className="bar-container">
            <div 
              className="bar-fill hunger-fill" 
              style={{ width: `${gameState.hunger}%` }}
            ></div>
          </div>
          <div className="hunger-value">{Math.round(gameState.hunger)}%</div>
        </div>
      </div>

      {/* Bottom - Action Buttons */}
      <div className="hud-section bottom">
        <button className="hud-button" onClick={() => console.log('Trabajar')}>💼 Trabajar</button>
        <button className="hud-button" onClick={() => console.log('Tienda')}>🛒 Tienda</button>
        <button className="hud-button" onClick={() => console.log('Descansar')}>🛏️ Descansar</button>
        <button className="hud-button" onClick={() => console.log('Mapa')}>🗺️ Mapa</button>
        <button className="hud-button" onClick={() => console.log('Transporte')}>🚌 Transporte</button>
      </div>

      {/* Location Display */}
      <div className="location-display">
        📍 {gameState.location}
      </div>
    </div>
  )
}

export default HUD