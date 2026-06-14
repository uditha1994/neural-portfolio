import React from 'react'
import { motion } from 'framer-motion'

interface NeonButtonProps {
    children: React.ReactNode
    onClick?: () => void
    href?: string
    variant?: 'cyan' | 'magenta' | 'purple'
    size?: 'sm' | 'md' | 'lg'
    className?: string
}

const NeonButton: React.FC<NeonButtonProps> = ({
    children,
    onClick,
    href,
    variant = 'cyan',
    size = 'md',
    className = ''
}) => {
    const colors = {
        cyan: {
            border: 'var(--neon-cyan)',
            shadow: 'var(--glow-cyan)',
            bg: 'rgba(0, 255, 245, 0.1)'
        },
        magenta: {
            border: 'var(--neon-magenta)',
            shadow: 'var(--glow-magenta)',
            bg: 'rgba(255, 0, 255, 0.1)'
        },
        purple: {
            border: 'var(--neon-purple)',
            shadow: 'var(--glow-purple)',
            bg: 'rgba(180, 0, 255, 0.1)'
        }
    }

    const sizes = {
        sm: { padding: '8px 20px', fontSize: '0.9rem' },
        md: { padding: '12px 32px', fontSize: '1rem' },
        lg: { padding: '16px 48px', fontSize: '1.1rem' }
    }

    const baseStyles: React.CSSProperties = {
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
        background: 'transparent',
        border: `2px solid ${colors[variant].border}`,
        color: colors[variant].border,
        fontFamily: 'var(--font-heading)',
        fontWeight: 600,
        letterSpacing: '2px',
        textTransform: 'uppercase',
        textDecoration: 'none',
        cursor: 'pointer',
        overflow: 'hidden',
        ...sizes[size]
    }

    const Component = href ? motion.a : motion.button

    return (
        <Component
            href={href}
            onClick={onClick}
            className={className}
            style={baseStyles}
            whileHover={{
                backgroundColor: colors[variant].bg,
                boxShadow: colors[variant].shadow,
                scale: 1.02
            }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
        >
            <motion.span
                style={{
                    position: 'absolute',
                    top: 0,
                    left: '-100%',
                    width: '100%',
                    height: '100%',
                    background: `linear-gradient(90deg, transparent, ${colors[variant].bg}, transparent)`,
                }}
                animate={{
                    left: ['−100%', '100%']
                }}
                transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatDelay: 3
                }}
            />
            {children}
        </Component>
    )
}

export default NeonButton