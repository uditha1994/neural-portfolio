import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../../store/useStore'

const CursorFollower: React.FC = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
    const { cursorHover } = useStore()

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY })
        }

        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    return (
        <>
            {/* Outer circle */}
            <motion.div
                animate={{
                    x: mousePosition.x - 20,
                    y: mousePosition.y - 20,
                    scale: cursorHover ? 1.5 : 1,
                }}
                transition={{
                    type: 'spring',
                    damping: 30,
                    stiffness: 200,
                }}
                style={{
                    position: 'fixed',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    border: `2px solid ${cursorHover ? 'var(--neon-magenta)' : 'var(--neon-cyan)'}`,
                    pointerEvents: 'none',
                    zIndex: 10000,
                    mixBlendMode: 'difference',
                }}
            />

            {/* Inner dot */}
            <motion.div
                animate={{
                    x: mousePosition.x - 4,
                    y: mousePosition.y - 4,
                }}
                transition={{
                    type: 'spring',
                    damping: 50,
                    stiffness: 300,
                }}
                style={{
                    position: 'fixed',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: 'var(--neon-cyan)',
                    pointerEvents: 'none',
                    zIndex: 10001,
                }}
            />
        </>
    )
}

export default CursorFollower