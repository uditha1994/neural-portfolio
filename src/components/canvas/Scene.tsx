import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei'
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import NeuralNetwork from '../3d/NeuralNetwork'
import FloatingCode from '../3d/FloatingCode'
import DataStream from '../3d/DataStream'
import HologramModel from '../3d/HologramModel'
import ParticleField from '../3d/ParticleField'

const Scene: React.FC = () => {
    return (
        <div className="canvas-container">
            <Canvas>
                <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={75} />

                <ambientLight intensity={0.2} />
                <pointLight position={[10, 10, 10]} intensity={0.5} color="#00fff5" />
                <pointLight position={[-10, -10, -10]} intensity={0.3} color="#ff00ff" />

                <Suspense fallback={null}>
                    {/* Main 3D Elements */}
                    <NeuralNetwork />
                    <HologramModel />
                    <FloatingCode />
                    <DataStream count={300} />
                    <ParticleField count={1500} />
                </Suspense>

                {/* Post-processing effects */}
                <EffectComposer>
                    <Bloom
                        luminanceThreshold={0.2}
                        luminanceSmoothing={0.9}
                        intensity={1.5}
                    />
                    <ChromaticAberration
                        blendFunction={BlendFunction.NORMAL}
                        offset={[0.0005, 0.0005]}
                    />
                </EffectComposer>

                <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    autoRotate
                    autoRotateSpeed={0.5}
                    maxPolarAngle={Math.PI / 2}
                    minPolarAngle={Math.PI / 2}
                />
            </Canvas>
        </div>
    )
}

export default Scene