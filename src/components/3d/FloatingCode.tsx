import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'

const codeSnippets = [
    'const AI = () => {}',
    'function learn() {}',
    'class Neural {}',
    'import React',
    'export default',
    '<Component />',
    'async/await',
    'npm install',
    'git commit',
    '// TODO: 🚀',
    'useState()',
    'useEffect()',
    'console.log()',
    'return data',
    'if (success)',
    'for (let i)',
    'map(item =>',
    '{ ...spread }',
    'try { } catch',
    'Promise.all()'
]

const FloatingCode: React.FC = () => {
    const groupRef = useRef<THREE.Group>(null)

    const codeElements = useMemo(() => {
        return codeSnippets.map((text, i) => ({
            text,
            position: new THREE.Vector3(
                (Math.random() - 0.5) * 15,
                (Math.random() - 0.5) * 15,
                (Math.random() - 0.5) * 10 - 5
            ),
            speed: 0.1 + Math.random() * 0.2,
            opacity: 0.3 + Math.random() * 0.4
        }))
    }, [])

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.children.forEach((child, i) => {
                const element = codeElements[i]
                child.position.y += element.speed * 0.01
                child.position.x += Math.sin(state.clock.elapsedTime + i) * 0.001

                if (child.position.y > 8) {
                    child.position.y = -8
                }
            })
        }
    })

    return (
        <group ref={groupRef}>
            {codeElements.map((element, i) => (
                <Text
                    key={i}
                    position={element.position}
                    fontSize={0.15}
                    color="#00fff5"
                    anchorX="center"
                    anchorY="middle"
                    fillOpacity={element.opacity}
                    font="/fonts/ShareTechMono-Regular.ttf"
                >
                    {element.text}
                </Text>
            ))}
        </group>
    )
}

export default FloatingCode