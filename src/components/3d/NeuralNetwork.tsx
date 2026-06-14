import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const NeuralNetwork: React.FC = () => {
    const groupRef = useRef<THREE.Group>(null)
    const linesRef = useRef<THREE.LineSegments>(null)

    // Generate neural network nodes
    const { nodes, connections } = useMemo(() => {
        const nodeCount = 80
        const nodes: THREE.Vector3[] = []
        const connections: number[] = []

        // Create nodes in a spherical distribution
        for (let i = 0; i < nodeCount; i++) {
            const phi = Math.acos(2 * Math.random() - 1)
            const theta = 2 * Math.PI * Math.random()
            const radius = 3 + Math.random() * 2

            nodes.push(new THREE.Vector3(
                radius * Math.sin(phi) * Math.cos(theta),
                radius * Math.sin(phi) * Math.sin(theta),
                radius * Math.cos(phi)
            ))
        }

        // Create connections between nearby nodes
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const distance = nodes[i].distanceTo(nodes[j])
                if (distance < 2) {
                    connections.push(i, j)
                }
            }
        }

        return { nodes, connections }
    }, [])

    // Create geometry for nodes
    const nodeGeometry = useMemo(() => {
        const geometry = new THREE.BufferGeometry()
        const positions = new Float32Array(nodes.length * 3)
        const colors = new Float32Array(nodes.length * 3)

        nodes.forEach((node, i) => {
            positions[i * 3] = node.x
            positions[i * 3 + 1] = node.y
            positions[i * 3 + 2] = node.z

            // Gradient colors
            const color = new THREE.Color()
            color.setHSL(0.5 + (i / nodes.length) * 0.3, 1, 0.5)
            colors[i * 3] = color.r
            colors[i * 3 + 1] = color.g
            colors[i * 3 + 2] = color.b
        })

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

        return geometry
    }, [nodes])

    // Create geometry for connections
    const lineGeometry = useMemo(() => {
        const geometry = new THREE.BufferGeometry()
        const positions = new Float32Array(connections.length * 3)

        connections.forEach((nodeIndex, i) => {
            const node = nodes[nodeIndex]
            positions[i * 3] = node.x
            positions[i * 3 + 1] = node.y
            positions[i * 3 + 2] = node.z
        })

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
        return geometry
    }, [nodes, connections])

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = state.clock.elapsedTime * 0.1
            groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1
        }
    })

    return (
        <group ref={groupRef}>
            {/* Neural nodes */}
            <points geometry={nodeGeometry}>
                <pointsMaterial
                    size={0.1}
                    vertexColors
                    transparent
                    opacity={0.8}
                    sizeAttenuation
                />
            </points>

            {/* Connections */}
            <lineSegments ref={linesRef} geometry={lineGeometry}>
                <lineBasicMaterial
                    color="#00fff5"
                    transparent
                    opacity={0.3}
                />
            </lineSegments>

            {/* Central core */}
            <mesh>
                <icosahedronGeometry args={[0.5, 1]} />
                <meshBasicMaterial
                    color="#00fff5"
                    wireframe
                    transparent
                    opacity={0.5}
                />
            </mesh>

            {/* Outer shell */}
            <mesh>
                <icosahedronGeometry args={[5.5, 2]} />
                <meshBasicMaterial
                    color="#b400ff"
                    wireframe
                    transparent
                    opacity={0.1}
                />
            </mesh>
        </group>
    )
}

export default NeuralNetwork