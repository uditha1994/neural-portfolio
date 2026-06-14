import React, { useState } from 'react'
import { motion } from 'framer-motion'
import GlitchText from '../ui/GlitchText'
import HologramCard from '../ui/HologramCard'
import CircuitLine from '../ui/CircuitLine'
import { academics } from '../../data/portfolioData'

const AcademicSection: React.FC = () => {
    const [activeAcademic, setActiveAcademic] = useState(0)

    return (
        <section id="academic" className="section">
            <div className="grid-background" />

            <div style={{ maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{ textAlign: 'center', marginBottom: '60px' }}
                >
                    <motion.span
                        style={{
                            fontFamily: 'var(--font-mono)',
                            color: 'var(--neon-green)',
                            fontSize: '0.9rem',
                            letterSpacing: '3px',
                            display: 'block',
                            marginBottom: '15px',
                        }}
                    >
                        {'<EDUCATION />'}
                    </motion.span>

                    <GlitchText text="Academic Journey" tag="h2" className="section-title" />

                    <p style={{
                        fontFamily: 'var(--font-body)',
                        color: 'var(--text-secondary)',
                        fontSize: '1.1rem',
                        maxWidth: '600px',
                        margin: '20px auto 0',
                    }}>
                        My educational background and certifications that shaped my expertise
                    </p>
                </motion.div>

                {/* Timeline Layout */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '300px 1fr',
                    gap: '50px',
                    alignItems: 'start',
                }}
                    className="academic-grid"
                >
                    {/* Left Side - Timeline Navigation */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        style={{ position: 'sticky', top: '150px' }}
                    >
                        {academics.map((academic, index) => (
                            <motion.div
                                key={academic.id}
                                onClick={() => setActiveAcademic(index)}
                                whileHover={{ x: 10 }}
                                style={{
                                    position: 'relative',
                                    padding: '20px',
                                    paddingLeft: '40px',
                                    cursor: 'pointer',
                                    borderLeft: `2px solid ${activeAcademic === index
                                        ? 'var(--neon-cyan)'
                                        : 'rgba(255, 255, 255, 0.1)'}`,
                                    transition: 'all 0.3s ease',
                                }}
                            >
                                {/* Timeline dot */}
                                <motion.div
                                    animate={{
                                        scale: activeAcademic === index ? [1, 1.2, 1] : 1,
                                    }}
                                    transition={{ duration: 1, repeat: activeAcademic === index ? Infinity : 0 }}
                                    style={{
                                        position: 'absolute',
                                        left: '-8px',
                                        top: '25px',
                                        width: '14px',
                                        height: '14px',
                                        borderRadius: '50%',
                                        background: activeAcademic === index
                                            ? 'var(--neon-cyan)'
                                            : 'var(--secondary-bg)',
                                        border: `2px solid ${activeAcademic === index
                                            ? 'var(--neon-cyan)'
                                            : 'var(--text-muted)'}`,
                                        boxShadow: activeAcademic === index
                                            ? 'var(--glow-cyan)'
                                            : 'none',
                                    }}
                                />

                                <div style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '0.8rem',
                                    color: activeAcademic === index
                                        ? 'var(--neon-cyan)'
                                        : 'var(--text-muted)',
                                    marginBottom: '5px',
                                }}>
                                    {academic.period}
                                </div>

                                <div style={{
                                    fontFamily: 'var(--font-heading)',
                                    fontSize: '1rem',
                                    fontWeight: 600,
                                    color: activeAcademic === index
                                        ? 'var(--text-primary)'
                                        : 'var(--text-secondary)',
                                }}>
                                    {academic.degree.split(' ').slice(0, 3).join(' ')}...
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Right Side - Details */}
                    <motion.div
                        key={activeAcademic}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        <HologramCard glowColor="var(--neon-green)">
                            {/* Degree Header */}
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'flex-start',
                                marginBottom: '25px',
                                flexWrap: 'wrap',
                                gap: '15px',
                            }}>
                                <div>
                                    <h3 style={{
                                        fontFamily: 'var(--font-heading)',
                                        fontSize: '1.6rem',
                                        fontWeight: 600,
                                        color: 'var(--text-primary)',
                                        marginBottom: '10px',
                                    }}>
                                        {academics[activeAcademic].degree}
                                    </h3>

                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '15px',
                                        flexWrap: 'wrap',
                                    }}>
                                        <span style={{
                                            fontFamily: 'var(--font-body)',
                                            fontSize: '1.1rem',
                                            color: 'var(--neon-green)',
                                        }}>
                                            {academics[activeAcademic].institution}
                                        </span>

                                        <span style={{
                                            padding: '4px 12px',
                                            background: 'rgba(0, 255, 102, 0.1)',
                                            border: '1px solid var(--neon-green)',
                                            borderRadius: '20px',
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '0.8rem',
                                            color: 'var(--neon-green)',
                                        }}>
                                            {academics[activeAcademic].period}
                                        </span>
                                    </div>
                                </div>

                                {academics[activeAcademic].gpa && (
                                    <div style={{
                                        textAlign: 'center',
                                        padding: '15px 25px',
                                        background: 'rgba(0, 255, 102, 0.05)',
                                        border: '1px solid var(--neon-green)',
                                        borderRadius: '12px',
                                    }}>
                                        <div style={{
                                            fontFamily: 'var(--font-heading)',
                                            fontSize: '1.8rem',
                                            fontWeight: 700,
                                            color: 'var(--neon-green)',
                                            textShadow: 'var(--glow-cyan)',
                                        }}>
                                            {academics[activeAcademic].gpa}
                                        </div>
                                        <div style={{
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '0.7rem',
                                            color: 'var(--text-muted)',
                                        }}>
                                            GPA
                                        </div>
                                    </div>
                                )}
                            </div>

                            <CircuitLine length="100%" className="my-circuit" />

                            {/* Specialization */}
                            <div style={{ marginTop: '25px', marginBottom: '25px' }}>
                                <h4 style={{
                                    fontFamily: 'var(--font-heading)',
                                    fontSize: '0.9rem',
                                    fontWeight: 500,
                                    color: 'var(--text-muted)',
                                    letterSpacing: '2px',
                                    marginBottom: '10px',
                                }}>
                                    SPECIALIZATION
                                </h4>
                                <p style={{
                                    fontFamily: 'var(--font-body)',
                                    fontSize: '1.1rem',
                                    color: 'var(--text-primary)',
                                }}>
                                    {academics[activeAcademic].specialization}
                                </p>
                            </div>

                            {/* Achievements */}
                            <div style={{ marginBottom: '25px' }}>
                                <h4 style={{
                                    fontFamily: 'var(--font-heading)',
                                    fontSize: '0.9rem',
                                    fontWeight: 500,
                                    color: 'var(--text-muted)',
                                    letterSpacing: '2px',
                                    marginBottom: '15px',
                                }}>
                                    KEY ACHIEVEMENTS
                                </h4>
                                <div style={{
                                    display: 'grid',
                                    gap: '12px',
                                }}>
                                    {academics[activeAcademic].achievements.map((achievement, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '12px',
                                                padding: '12px 15px',
                                                background: 'rgba(255, 255, 255, 0.02)',
                                                borderRadius: '8px',
                                                borderLeft: '3px solid var(--neon-green)',
                                            }}
                                        >
                                            <span style={{ color: 'var(--neon-green)' }}>◈</span>
                                            <span style={{
                                                fontFamily: 'var(--font-body)',
                                                color: 'var(--text-secondary)',
                                            }}>
                                                {achievement}
                                            </span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Thesis */}
                            {academics[activeAcademic].thesis && (
                                <div style={{
                                    padding: '20px',
                                    background: 'rgba(0, 255, 102, 0.03)',
                                    border: '1px solid rgba(0, 255, 102, 0.2)',
                                    borderRadius: '12px',
                                }}>
                                    <h4 style={{
                                        fontFamily: 'var(--font-heading)',
                                        fontSize: '0.85rem',
                                        fontWeight: 500,
                                        color: 'var(--neon-green)',
                                        letterSpacing: '2px',
                                        marginBottom: '10px',
                                    }}>
                                        📄 THESIS / RESEARCH
                                    </h4>
                                    <p style={{
                                        fontFamily: 'var(--font-body)',
                                        fontSize: '1rem',
                                        color: 'var(--text-primary)',
                                        fontStyle: 'italic',
                                    }}>
                                        "{academics[activeAcademic].thesis}"
                                    </p>
                                </div>
                            )}
                        </HologramCard>
                    </motion.div>
                </div>
            </div>

            <style>{`
        .section-title {
          font-size: 3rem;
          color: var(--text-primary);
        }
        
        .my-circuit {
          margin: 20px 0;
        }
        
        @media (max-width: 900px) {
          .academic-grid {
            grid-template-columns: 1fr !important;
          }
        }
        
        @media (max-width: 768px) {
          .section-title {
            font-size: 2rem;
          }
        }
      `}</style>
        </section>
    )
}

export default AcademicSection