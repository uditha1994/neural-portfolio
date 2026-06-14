import React from 'react'
import { motion } from 'framer-motion'
import GlitchText from '../ui/GlitchText'
import HologramCard from '../ui/HologramCard'
import { experiences } from '../../data/portfolioData'

const ExperienceSection: React.FC = () => {
    return (
        <section id="experience" className="section" style={{ background: 'var(--secondary-bg)' }}>
            <div className="grid-background" />

            <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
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
                            color: 'var(--neon-orange)',
                            fontSize: '0.9rem',
                            letterSpacing: '3px',
                            display: 'block',
                            marginBottom: '15px',
                        }}
                    >
                        {'<CAREER />'}
                    </motion.span>

                    <GlitchText text="Work Experience" tag="h2" className="section-title" />

                    <p style={{
                        fontFamily: 'var(--font-body)',
                        color: 'var(--text-secondary)',
                        fontSize: '1.1rem',
                        maxWidth: '600px',
                        margin: '20px auto 0',
                    }}>
                        A timeline of my professional journey and contributions
                    </p>
                </motion.div>

                {/* Experience Timeline */}
                <div style={{ position: 'relative' }}>
                    {/* Central Timeline Line */}
                    <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: '100%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: 'easeInOut' }}
                        style={{
                            position: 'absolute',
                            left: '50%',
                            top: 0,
                            width: '2px',
                            background: 'linear-gradient(180deg, var(--neon-cyan), var(--neon-magenta), var(--neon-orange))',
                            transform: 'translateX(-50%)',
                            boxShadow: '0 0 10px rgba(0, 255, 245, 0.5)',
                        }}
                        className="timeline-line"
                    />

                    {/* Experience Cards */}
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={exp.id}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            style={{
                                display: 'flex',
                                justifyContent: index % 2 === 0 ? 'flex-end' : 'flex-start',
                                paddingRight: index % 2 === 0 ? 'calc(50% + 40px)' : '0',
                                paddingLeft: index % 2 === 0 ? '0' : 'calc(50% + 40px)',
                                marginBottom: '40px',
                                position: 'relative',
                            }}
                            className="experience-item"
                        >
                            {/* Timeline Node */}
                            <motion.div
                                whileHover={{ scale: 1.3 }}
                                style={{
                                    position: 'absolute',
                                    left: '50%',
                                    top: '30px',
                                    transform: 'translateX(-50%)',
                                    width: '20px',
                                    height: '20px',
                                    borderRadius: '50%',
                                    background: 'var(--primary-bg)',
                                    border: '3px solid var(--neon-cyan)',
                                    boxShadow: 'var(--glow-cyan)',
                                    zIndex: 10,
                                }}
                                className="timeline-node"
                            />

                            {/* Card */}
                            <HologramCard
                                glowColor={exp.type === 'Full-time' ? 'var(--neon-cyan)' :
                                    exp.type === 'Part-time' ? 'var(--neon-magenta)' :
                                        'var(--neon-orange)'}
                            >
                                {/* Header */}
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'flex-start',
                                    marginBottom: '20px',
                                    flexWrap: 'wrap',
                                    gap: '10px',
                                }}>
                                    <div>
                                        <h3 style={{
                                            fontFamily: 'var(--font-heading)',
                                            fontSize: '1.4rem',
                                            fontWeight: 600,
                                            color: 'var(--text-primary)',
                                            marginBottom: '5px',
                                        }}>
                                            {exp.role}
                                        </h3>
                                        <div style={{
                                            fontFamily: 'var(--font-body)',
                                            fontSize: '1.1rem',
                                            color: 'var(--neon-cyan)',
                                        }}>
                                            {exp.company}
                                        </div>
                                    </div>

                                    <div style={{ textAlign: 'right' }}>
                                        <span style={{
                                            display: 'inline-block',
                                            padding: '4px 12px',
                                            background: exp.type === 'Full-time'
                                                ? 'rgba(0, 255, 245, 0.1)'
                                                : exp.type === 'Part-time'
                                                    ? 'rgba(255, 0, 255, 0.1)'
                                                    : 'rgba(255, 102, 0, 0.1)',
                                            border: `1px solid ${exp.type === 'Full-time'
                                                ? 'var(--neon-cyan)'
                                                : exp.type === 'Part-time'
                                                    ? 'var(--neon-magenta)'
                                                    : 'var(--neon-orange)'}`,
                                            borderRadius: '20px',
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '0.75rem',
                                            color: exp.type === 'Full-time'
                                                ? 'var(--neon-cyan)'
                                                : exp.type === 'Part-time'
                                                    ? 'var(--neon-magenta)'
                                                    : 'var(--neon-orange)',
                                            marginBottom: '8px',
                                        }}>
                                            {exp.type}
                                        </span>
                                        <div style={{
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '0.8rem',
                                            color: 'var(--text-muted)',
                                        }}>
                                            {exp.period}
                                        </div>
                                        <div style={{
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '0.75rem',
                                            color: 'var(--text-muted)',
                                        }}>
                                            📍 {exp.location}
                                        </div>
                                    </div>
                                </div>

                                {/* Description */}
                                <p style={{
                                    fontFamily: 'var(--font-body)',
                                    fontSize: '0.95rem',
                                    color: 'var(--text-secondary)',
                                    lineHeight: 1.7,
                                    marginBottom: '20px',
                                }}>
                                    {exp.description}
                                </p>

                                {/* Responsibilities */}
                                <div style={{ marginBottom: '20px' }}>
                                    <h4 style={{
                                        fontFamily: 'var(--font-heading)',
                                        fontSize: '0.85rem',
                                        fontWeight: 500,
                                        color: 'var(--text-muted)',
                                        letterSpacing: '2px',
                                        marginBottom: '12px',
                                    }}>
                                        KEY RESPONSIBILITIES
                                    </h4>
                                    <ul style={{
                                        listStyle: 'none',
                                        display: 'grid',
                                        gap: '8px',
                                    }}>
                                        {exp.responsibilities.map((resp, i) => (
                                            <motion.li
                                                key={i}
                                                initial={{ opacity: 0, x: -10 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: i * 0.1 }}
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'flex-start',
                                                    gap: '10px',
                                                    fontFamily: 'var(--font-body)',
                                                    fontSize: '0.9rem',
                                                    color: 'var(--text-secondary)',
                                                }}
                                            >
                                                <span style={{ color: 'var(--neon-cyan)', marginTop: '2px' }}>▹</span>
                                                {resp}
                                            </motion.li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Technologies */}
                                <div style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    gap: '8px',
                                }}>
                                    {exp.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            style={{
                                                padding: '4px 10px',
                                                background: 'rgba(255, 255, 255, 0.05)',
                                                borderRadius: '4px',
                                                fontFamily: 'var(--font-mono)',
                                                fontSize: '0.75rem',
                                                color: 'var(--text-muted)',
                                            }}
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </HologramCard>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style>{`
        .section-title {
          font-size: 3rem;
          color: var(--text-primary);
        }
        
        @media (max-width: 900px) {
          .timeline-line {
            left: 20px !important;
          }
          
          .timeline-node {
            left: 20px !important;
          }
          
          .experience-item {
            padding-left: 60px !important;
            padding-right: 0 !important;
            justify-content: flex-start !important;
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

export default ExperienceSection