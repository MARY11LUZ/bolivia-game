import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'

function NPC({ npc, gameState }) {
  const groupRef = useRef()
  const [showDialogue, setShowDialogue] = React.useState(false)
  const [currentDialogue, setCurrentDialogue] = React.useState(0)

  // Animación de movimiento
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(Date.now() * 0.001) * 0.3
    }
  })

  const handleClick = () => {
    setShowDialogue(true)
    setCurrentDialogue(Math.floor(Math.random() * npc.dialogues.length))
    setTimeout(() => setShowDialogue(false), 3000)
  }

  return (
    <group ref={groupRef} position={npc.position} onClick={handleClick}>
      {/* Cuerpo del NPC */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.3, 0.3, 1.5, 8]} />
        <meshStandardMaterial color={npc.color} roughness={0.8} />
      </mesh>

      {/* Cabeza */}
      <mesh position={[0, 1, 0]} castShadow>
        <sphereGeometry args={[0.25, 8, 8]} />
        <meshStandardMaterial color="#FDBCB4" />
      </mesh>

      {/* Nombre */}
      <Text position={[0, 2, 0]} fontSize={0.3} color="#000000" anchorX="center">
        {npc.name}
      </Text>

      {/* Diálogo flotante */}
      {showDialogue && (
        <group position={[0, 2.5, 0]}>
          <mesh>
            <planeGeometry args={[3, 0.6]} />
            <meshStandardMaterial color="#FFFACD" />
          </mesh>
          <Text position={[0, 0, 0.01]} fontSize={0.15} color="#000000" maxWidth={2.8} anchorX="center">
            {npc.dialogues[currentDialogue]}
          </Text>
        </group>
      )}
    </group>
  )
}

export default NPC
