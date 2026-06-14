import React, { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

interface HologramCardProps {
    children: React.ReactNode
    className?: string
    glowColor?: string
}

const HologramCard: React.FC<HologramCardProps> = ({
    children,
    className = '',
    glowColor = 'var(--neon-cyan)'
}) => {
    const ref = useRef<HTMLDivElement>(null)

    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const mouseXSpring = useSpring(x)
    const mouseYSpring = useSpring(y)

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['17.5deg', '-17.5deg'])
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-17.5deg', '17.5deg'])

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return

        const rect = ref.current.getBoundingClientRect()
        const width = rect.width
        const height = rect.height

        const mouseX = e.clientX - rect.left
        const mouseY = e.clientY - rect.top

        const xPct = mouseX / width - 0.5
        const yPct = mouseY / height - 0.5

        x.set(xPct)
        y.set(yPct)
    }

    const handleMouseLeave = () => {
        x.set(0)
        y.set(0)
    }

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
                perspective: 1000,
            }}
            className={className}
        >
            <div
                style={{
                    position: 'relative',
                    background: 'rgba(18, 18, 26, 0.9)',
                    backdropFilter: 'blur(20px)',
                    border: `1px solid ${glowColor}`,
                    borderRadius: '16px',
                    padding: '24px',
                    overflow: 'hidden',
                    transform: 'translateZ(50px)',
                }}
            >
                {/* Hologram scan line */}
                <motion.div
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '2px',
                        background: `linear-gradient(90deg, transparent, ${glowColor}, transparent)`,
                    }}
                    animate={{
                        top: ['0%', '100%', '0%'],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: 'linear',
                    }}
                />

                {/* Corner accents */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '20px',
                    height: '20px',
                    borderTop: `2px solid ${glowColor}`,
                    borderLeft: `2px solid ${glowColor}`,
                }} />
                <div style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '20px',
                    height: '20px',
                    borderTop: `2px solid ${glowColor}`,
                    borderRight: `2px solid ${glowColor}`,
                }} />
                <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '20px',
                    height: '20px',
                    borderBottom: `2px solid ${glowColor}`,
                    borderLeft: `2px solid ${glowColor}`,
                }} />
                <div style={{
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                    width: '20px',
                    height: '20px',
                    borderBottom: `2px solid ${glowColor}`,
                    borderRight: `2px solid ${glowColor}`,
                }} />

                {children}
            </div>
        </motion.div>
    )
}

export default HologramCard