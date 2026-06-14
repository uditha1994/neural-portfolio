import React from 'react'
import { motion } from 'framer-motion'

interface CircuitLineProps {
    direction?: 'horizontal' | 'vertical'
    length?: string
    className?: string
}

const CircuitLine: React.FC<CircuitLineProps> = ({
    direction = 'horizontal',
    length = '100%',
    className = ''
}) => {
    const isHorizontal = direction === 'horizontal'

    return (
        <div
            className={className}
            style={{
                position: 'relative',
                width: isHorizontal ? length : '2px',
                height: isHorizontal ? '2px' : length,
            }}
        >
            {/* Base line */}
            <div style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                background: 'rgba(0, 255, 245, 0.2)',
            }} />

            {/* Animated glow */}
            <motion.div
                style={{
                    position: 'absolute',
                    width: isHorizontal ? '50px' : '100%',
                    height: isHorizontal ? '100%' : '50px',
                    background: 'linear-gradient(90deg, transparent, var(--neon-cyan), transparent)',
                    boxShadow: 'var(--glow-cyan)',
                }}
                animate={{
                    x: isHorizontal ? ['-50px', '100%'] : 0,
                    y: isHorizontal ? 0 : ['-50px', '100%'],
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'linear',
                }}
            />

            {/* Circuit nodes */}
            <div style={{
                position: 'absolute',
                top: isHorizontal ? '50%' : 0,
                left: isHorizontal ? 0 : '50%',
                transform: 'translate(-50%, -50%)',
                width: '8px',
                height: '8px',
                background: 'var(--neon-cyan)',
                borderRadius: '50%',
                boxShadow: 'var(--glow-cyan)',
            }} />
            <div style={{
                position: 'absolute',
                top: isHorizontal ? '50%' : '100%',
                left: isHorizontal ? '100%' : '50%',
                transform: 'translate(-50%, -50%)',
                width: '8px',
                height: '8px',
                background: 'var(--neon-cyan)',
                borderRadius: '50%',
                boxShadow: 'var(--glow-cyan)',
            }} />
        </div>
    )
}

export default CircuitLine