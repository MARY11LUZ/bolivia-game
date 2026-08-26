import React from 'react'
import { useFrame } from '@react-three/fiber'

function Map({ gameState }) {
  return (
    <group>
      {/* TERRENO - Hoyada entre cerros */}
      <mesh position={[0, -2, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#8B7355" />
      </mesh>

      {/* FONDO - Nevado Illimani */}
      <mesh position={[0, 20, -80]} scale={[50, 40, 1]}>
        <planeGeometry args={[1, 1]} />
        <meshStandardMaterial color="#FFFAFA" />
      </mesh>

      {/* ZONA 1 - EL PRADO */}
      <group position={[0, 0, 0]}>
        {/* Avenida */}
        <mesh position={[0, -1.9, 0]}>
          <planeGeometry args={[20, 40]} />
          <meshStandardMaterial color="#444444" />
        </mesh>
        {/* Parque en medio */}
        <mesh position={[0, -1.8, 0]}>
          <planeGeometry args={[8, 30]} />
          <meshStandardMaterial color="#228B22" />
        </mesh>
        {/* Edificios altos - lado izquierdo */}
        <mesh position={[-12, 5, 0]}>
          <boxGeometry args={[8, 15, 6]} />
          <meshStandardMaterial color="#FFD700" />
        </mesh>
        <mesh position={[-12, 5, 8]}>
          <boxGeometry args={[8, 12, 6]} />
          <meshStandardMaterial color="#87CEEB" />
        </mesh>
        {/* Edificios - lado derecho */}
        <mesh position={[12, 5, 0]}>
          <boxGeometry args={[8, 14, 6]} />
          <meshStandardMaterial color="#FFB6C1" />
        </mesh>
      </group>

      {/* ZONA 2 - PLAZA SAN FRANCISCO */}
      <group position={[-8, 0, -8]}>
        {/* Plaza de piedra */}
        <mesh position={[0, -1.7, 0]}>
          <planeGeometry args={[15, 15]} />
          <meshStandardMaterial color="#A9A9A9" />
        </mesh>
        {/* Iglesia - estructura ocre */}
        <mesh position={[0, 3, 0]}>
          <boxGeometry args={[6, 8, 6]} />
          <meshStandardMaterial color="#D2B48C" />
        </mesh>
        {/* Torre de la iglesia */}
        <mesh position={[0, 7, 0]}>
          <cylinderGeometry args={[1.5, 1.5, 6, 8]} />
          <meshStandardMaterial color="#8B4513" />
        </mesh>
      </group>

      {/* ZONA 3 - CALLE JAÉN */}
      <group position={[-5, 0, 5]}>
        {/* Calle peatonal */}
        <mesh position={[0, -1.7, 0]}>
          <planeGeometry args={[8, 20]} />
          <meshStandardMaterial color="#696969" />
        </mesh>
        {/* Casas coloniales izquierda */}
        <mesh position={[-6, 2, -8]}>
          <boxGeometry args={[5, 4, 4]} />
          <meshStandardMaterial color="#CD853F" />
        </mesh>
        <mesh position={[-6, 2, 0]}>
          <boxGeometry args={[5, 4, 4]} />
          <meshStandardMaterial color="#DEB887" />
        </mesh>
        {/* Casas coloniales derecha */}
        <mesh position={[6, 2, -8]}>
          <boxGeometry args={[5, 4, 4]} />
          <meshStandardMaterial color="#CD853F" />
        </mesh>
        <mesh position={[6, 2, 8]}>
          <boxGeometry args={[5, 4, 4]} />
          <meshStandardMaterial color="#D2B48C" />
        </mesh>
        {/* Sombrillas de colores */}
        <mesh position={[-2, 3, 0]} scale={[0.5, 0.5, 0.5]}>
          <coneGeometry args={[2, 2, 8]} />
          <meshStandardMaterial color="#FF1493" />
        </mesh>
        <mesh position={[0, 3, 3]} scale={[0.5, 0.5, 0.5]}>
          <coneGeometry args={[2, 2, 8]} />
          <meshStandardMaterial color="#9370DB" />
        </mesh>
        <mesh position={[2, 3, -3]} scale={[0.5, 0.5, 0.5]}>
          <coneGeometry args={[2, 2, 8]} />
          <meshStandardMaterial color="#FFFACD" />
        </mesh>
      </group>

      {/* ZONA 4 - ESTACIÓN TELEFÉRICO ROJA */}
      <group position={[8, 2, -5]}>
        {/* Estructura principal */}
        <mesh position={[0, 2, 0]}>
          <boxGeometry args={[4, 5, 4]} />
          <meshStandardMaterial color="#FF4500" />
        </mesh>
        {/* Cabina teleférico */}
        <mesh position={[0, 4, 0]}>
          <boxGeometry args={[2, 2, 2]} />
          <meshStandardMaterial color="#FF0000" />
        </mesh>
        {/* Cable */}
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="positions" array={new Float32Array([0, 4, 0, 20, 10, 20])} count={2} />
          </bufferGeometry>
          <lineBasicMaterial color="#333333" linewidth={2} />
        </lineSegments>
      </group>

      {/* ZONA 5 - ESTACIÓN TELEFÉRICO VERDE */}
      <group position={[10, 5, 8]}>
        {/* Estructura */}
        <mesh position={[0, 2, 0]}>
          <boxGeometry args={[4, 5, 4]} />
          <meshStandardMaterial color="#228B22" />
        </mesh>
        {/* Cabina */}
        <mesh position={[0, 4, 0]}>
          <boxGeometry args={[2, 2, 2]} />
          <meshStandardMaterial color="#00AA00" />
        </mesh>
        {/* Letrero "La Paz" */}
        <mesh position={[0, 6, 0]}>
          <boxGeometry args={[6, 1, 0.2]} />
          <meshStandardMaterial color="#FFFFFF" />
        </mesh>
      </group>

      {/* ZONA 6 - MERCADO LANZA */}
      <group position={[-10, 0, 0]}>
        {/* Piso mercado */}
        <mesh position={[0, -1.7, 0]}>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#808080" />
        </mesh>
        {/* Puestos con sombrillas rojas */}
        <mesh position={[-5, 2, -5]}>
          <boxGeometry args={[3, 3, 3]} />
          <meshStandardMaterial color="#DC143C" />
        </mesh>
        <mesh position={[0, 2, -5]}>
          <boxGeometry args={[3, 3, 3]} />
          <meshStandardMaterial color="#DC143C" />
        </mesh>
        <mesh position={[5, 2, -5]}>
          <boxGeometry args={[3, 3, 3]} />
          <meshStandardMaterial color="#DC143C" />
        </mesh>
        {/* Techo de calamina */}
        <mesh position={[0, 4, -5]}>
          <planeGeometry args={[18, 15]} />
          <meshStandardMaterial color="#A0522D" />
        </mesh>
      </group>

      {/* CERROS ALREDEDOR */}
      <mesh position={[-40, 15, 0]} scale={[15, 20, 10]}>
        <coneGeometry args={[2, 2, 8]} />
        <meshStandardMaterial color="#8B7355" />
      </mesh>
      <mesh position={[40, 15, 0]} scale={[15, 20, 10]}>
        <coneGeometry args={[2, 2, 8]} />
        <meshStandardMaterial color="#A0826D" />
      </mesh>
    </group>
  )
}

export default Map