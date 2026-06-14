import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

interface TerminalWindowProps {
    commands: string[]
    typingSpeed?: number
}

const TerminalWindow: React.FC<TerminalWindowProps> = ({
    commands,
    typingSpeed = 50
}) => {
    const [displayedLines, setDisplayedLines] = useState<string[]>([])
    const [currentLine, setCurrentLine] = useState('')
    const [lineIndex, setLineIndex] = useState(0)
    const [charIndex, setCharIndex] = useState(0)

    useEffect(() => {
        if (lineIndex >= commands.length) return

        const currentCommand = commands[lineIndex]

        if (charIndex < currentCommand.length) {
            const timeout = setTimeout(() => {
                setCurrentLine(prev => prev + currentCommand[charIndex])
                setCharIndex(prev => prev + 1)
            }, typingSpeed)
            return () => clearTimeout(timeout)
        } else {
            const timeout = setTimeout(() => {
                setDisplayedLines(prev => [...prev, currentLine])
                setCurrentLine('')
                setCharIndex(0)
                setLineIndex(prev => prev + 1)
            }, 500)
            return () => clearTimeout(timeout)
        }
    }, [lineIndex, charIndex, commands, typingSpeed, currentLine])

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
                background: 'rgba(10, 10, 15, 0.95)',
                border: '1px solid var(--neon-cyan)',
                borderRadius: '12px',
                overflow: 'hidden',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.9rem',
                boxShadow: 'var(--glow-cyan)',
            }}
        >
            {/* Terminal Header */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 16px',
                background: 'rgba(26, 26, 46, 0.8)',
                borderBottom: '1px solid rgba(0, 255, 245, 0.2)',
            }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }} />
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }} />
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27ca40' }} />
                <span style={{ marginLeft: '12px', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                    neural-terminal
                </span>
            </div>

            {/* Terminal Body */}
            <div style={{
                padding: '16px',
                minHeight: '200px',
                color: 'var(--neon-cyan)',
            }}>
                {displayedLines.map((line, index) => (
                    <div key={index} style={{ marginBottom: '8px' }}>
                        <span style={{ color: 'var(--neon-magenta)' }}>➜ </span>
                        <span style={{ color: 'var(--neon-green)' }}>~/portfolio </span>
                        <span style={{ color: 'var(--text-primary)' }}>{line}</span>
                    </div>
                ))}

                {lineIndex < commands.length && (
                    <div>
                        <span style={{ color: 'var(--neon-magenta)' }}>➜ </span>
                        <span style={{ color: 'var(--neon-green)' }}>~/portfolio </span>
                        <span style={{ color: 'var(--text-primary)' }}>{currentLine}</span>
                        <motion.span
                            animate={{ opacity: [1, 0] }}
                            transition={{ duration: 0.5, repeat: Infinity }}
                            style={{
                                display: 'inline-block',
                                width: '10px',
                                height: '18px',
                                background: 'var(--neon-cyan)',
                                marginLeft: '2px',
                                verticalAlign: 'middle',
                            }}
                        />
                    </div>
                )}
            </div>
        </motion.div>
    )
}

export default TerminalWindow