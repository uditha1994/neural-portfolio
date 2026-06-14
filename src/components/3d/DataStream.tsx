import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface DataStreamProps {
    count?: number
}

const DataStream: React.FC<DataStreamProps> = ({ count = 200 }) => {
    const pointsRef = useRef<THREE.Points>(null)

    const { positions, velocities } = useMemo(() => {
        const positions = new Float32Array(count * 3)
        const velocities = new Float32Array(count)

        for (let i = 0; i < count; i++) {
            // Position
            positions[i * 3] = (Math.random() - 0.5) * 20
            positions[i * 3 + 1] = (Math.random() - 0.5) * 20
            positions[i * 3 + 2] = (Math.random() - 0.5) * 10

            // Velocity
            velocities[i] = 0.02 + Math.random() * 0.05
        }

        return { positions, velocities }
    }, [count])

    const geometry = useMemo(() => {
        const geo = new THREE.BufferGeometry()
        geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
        return geo
    }, [positions])

    useFrame(() => {
        if (pointsRef.current) {
            const positions = pointsRef.current.geometry.attributes.position.array as Float32Array

            for (let i = 0; i < count; i++) {
                positions[i * 3 + 1] -= velocities[i]

                if (positions[i * 3 + 1] < -10) {
                    positions[i * 3 + 1] = 10
                    positions[i * 3] = (Math.random() - 0.5) * 20
                }
            }

            pointsRef.current.geometry.attributes.position.needsUpdate = true
        }
    })

    return (
        <points ref={pointsRef} geometry={geometry}>
            <pointsMaterial
                size={0.05}
                color="#00fff5"
                transparent
                opacity={0.6}
                sizeAttenuation
                blending={THREE.AdditiveBlending}
            />
        </points>
    )
}

export default DataStream