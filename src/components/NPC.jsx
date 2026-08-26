import React, { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'

function NPC({ npc, gameState }) {
  const groupRef = useRef()
  const [showDialogue, setShowDialogue] = useState(false)
  const [currentDialogue, setCurrentDialogue] = useState(0)

  // Animación de movimiento
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(Date.now() * 0.001) * 0.3
    }
  })

  const handleClick = () => {
    setShowDialogue(true)
    setCurrentDialogue(Math.floor(Math.random() * npc.dialogues.length))
  }

  return (
    <group ref={groupRef} position={npc.position} onClick={handleClick}>
      {/* Cuerpo del NPC */}
      <mesh>
        <cylinderGeometry args={[0.3, 0.3, 1.5, 8]} />
        <meshStandardMaterial color={npc.color} />
      </mesh>

      {/* Cabeza */}
      <mesh position={[0, 1, 0]}>
        <sphereGeometry args={[0.25, 8, 8]} />
        <meshStandardMaterial color="#FDBCB4" />
      </mesh>

      {/* Nombre */}
      <Text position={[0, 2, 0]} fontSize={0.3} color="#000000" anchorX="center">
        {npc.name}
      </Text>

      {/* Diálogo flotante */}
      {showDialogue && (
        <mesh position={[0, 2.5, 0]}>
          <planeGeometry args={[3, 0.6]} />
          <meshStandardMaterial color="#FFFACD" />
          <Text position={[0, 0, 0.01]} fontSize={0.15} color="#000000" maxWidth={2.8}>
            {npc.dialogues[currentDialogue]}
          </Text>
        </mesh>
      )}
    </group>
  )
}

export default NPC