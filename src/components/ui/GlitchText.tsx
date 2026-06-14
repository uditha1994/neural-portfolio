import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

interface GlitchTextProps {
    text: string
    className?: string
    tag?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
}

const GlitchText: React.FC<GlitchTextProps> = ({ text, className = '', tag = 'h1' }) => {
    const [isGlitching, setIsGlitching] = useState(false)

    useEffect(() => {
        const glitchInterval = setInterval(() => {
            setIsGlitching(true)
            setTimeout(() => setIsGlitching(false), 200)
        }, 5000)

        return () => clearInterval(glitchInterval)
    }, [])

    const Tag = tag

    const styles: React.CSSProperties = {
        position: 'relative',
        fontFamily: 'var(--font-heading)',
        fontWeight: 700,
        display: 'inline-block',
    }

    const glitchStyles: React.CSSProperties = {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
    }

    return (
        <motion.div
            style={{ position: 'relative', display: 'inline-block' }}
            animate={isGlitching ? { x: [-2, 2, -2, 0] } : {}}
            transition={{ duration: 0.2 }}
        >
            <Tag className={className} style={styles}>
                {text}
                {isGlitching && (
                    <>
                        <span
                            style={{
                                ...glitchStyles,
                                color: 'var(--neon-cyan)',
                                left: '2px',
                                textShadow: '-2px 0 var(--neon-magenta)',
                                clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)',
                                animation: 'glitch 0.2s infinite',
                            }}
                        >
                            {text}
                        </span>
                        <span
                            style={{
                                ...glitchStyles,
                                color: 'var(--neon-magenta)',
                                left: '-2px',
                                textShadow: '2px 0 var(--neon-cyan)',
                                clipPath: 'polygon(0 55%, 100% 55%, 100% 100%, 0 100%)',
                                animation: 'glitch 0.2s infinite reverse',
                            }}
                        >
                            {text}
                        </span>
                    </>
                )}
            </Tag>
        </motion.div>
    )
}

export default GlitchText