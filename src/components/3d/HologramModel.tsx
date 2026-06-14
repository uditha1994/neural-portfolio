import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const HologramModel: React.FC = () => {
    const groupRef = useRef<THREE.Group>(null)
    const innerRef = useRef<THREE.Mesh>(null)
    const outerRef = useRef<THREE.Mesh>(null)

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = state.clock.elapsedTime * 0.5
        }
        if (innerRef.current) {
            innerRef.current.rotation.x = state.clock.elapsedTime * 0.3
            innerRef.current.rotation.z = state.clock.elapsedTime * 0.2
        }
        if (outerRef.current) {
            outerRef.current.rotation.x = -state.clock.elapsedTime * 0.2
            outerRef.current.rotation.z = -state.clock.elapsedTime * 0.3
        }
    })

    return (
        <group ref={groupRef}>
            {/* Central CPU/Brain */}
            <mesh ref={innerRef}>
                <octahedronGeometry args={[1, 0]} />
                <meshBasicMaterial
                    color="#00fff5"
                    wireframe
                    transparent
                    opacity={0.8}
                />
            </mesh>

            {/* Inner ring */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[1.5, 0.02, 16, 100]} />
                <meshBasicMaterial color="#ff00ff" transparent opacity={0.6} />
            </mesh>

            {/* Middle ring */}
            <mesh ref={outerRef} rotation={[Math.PI / 3, 0, 0]}>
                <torusGeometry args={[2, 0.02, 16, 100]} />
                <meshBasicMaterial color="#b400ff" transparent opacity={0.5} />
            </mesh>

            {/* Outer ring */}
            <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
                <torusGeometry args={[2.5, 0.02, 16, 100]} />
                <meshBasicMaterial color="#00fff5" transparent opacity={0.4} />
            </mesh>

            {/* Data nodes */}
            {[...Array(8)].map((_, i) => {
                const angle = (i / 8) * Math.PI * 2
                const radius = 2
                return (
                    <mesh
                        key={i}
                        position={[
                            Math.cos(angle) * radius,
                            Math.sin(angle) * radius,
                            0
                        ]}
                    >
                        <sphereGeometry args={[0.08, 8, 8]} />
                        <meshBasicMaterial color="#00fff5" />
                    </mesh>
                )
            })}

            {/* Glowing core */}
            <mesh>
                <sphereGeometry args={[0.3, 16, 16]} />
                <meshBasicMaterial color="#00fff5" transparent opacity={0.3} />
            </mesh>
        </group>
    )
}

export default HologramModel