import React, { useState } from 'react'
import { motion } from 'framer-motion'
import GlitchText from '../ui/GlitchText'
import HologramCard from '../ui/HologramCard'
import CircuitLine from '../ui/CircuitLine'
import { personalInfo, skills } from '../../data/portfolioData'

const AboutSection: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'about' | 'skills' | 'interests'>('about')

    return (
        <section id="about" className="section" style={{ background: 'var(--secondary-bg)' }}>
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
                            color: 'var(--neon-purple)',
                            fontSize: '0.9rem',
                            letterSpacing: '3px',
                            display: 'block',
                            marginBottom: '15px',
                        }}
                    >
                        {'<ABOUT ME />'}
                    </motion.span>

                    <GlitchText text="Who Am I?" tag="h2" className="section-title" />

                    <p style={{
                        fontFamily: 'var(--font-body)',
                        color: 'var(--text-secondary)',
                        fontSize: '1.1rem',
                        maxWidth: '600px',
                        margin: '20px auto 0',
                    }}>
                        Get to know the person behind the code
                    </p>
                </motion.div>

                {/* Main Content Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '400px 1fr',
                    gap: '60px',
                    alignItems: 'start',
                }}
                    className="about-grid"
                >
                    {/* Left Side - Profile Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        {/* Profile Image Container */}
                        <div style={{ position: 'relative', marginBottom: '30px' }}>
                            {/* Decorative Frame */}
                            <motion.div
                                animate={{
                                    rotate: [0, 360],
                                }}
                                transition={{
                                    duration: 20,
                                    repeat: Infinity,
                                    ease: 'linear',
                                }}
                                style={{
                                    position: 'absolute',
                                    top: '-20px',
                                    left: '-20px',
                                    right: '-20px',
                                    bottom: '-20px',
                                    border: '2px solid transparent',
                                    borderRadius: '20px',
                                    background: 'linear-gradient(var(--secondary-bg), var(--secondary-bg)) padding-box, linear-gradient(135deg, var(--neon-cyan), var(--neon-magenta), var(--neon-purple)) border-box',
                                    zIndex: 0,
                                }}
                            />

                            {/* Glowing corners */}
                            <div style={{
                                position: 'absolute',
                                top: '-5px',
                                left: '-5px',
                                width: '30px',
                                height: '30px',
                                borderTop: '3px solid var(--neon-cyan)',
                                borderLeft: '3px solid var(--neon-cyan)',
                                borderRadius: '8px 0 0 0',
                                boxShadow: 'var(--glow-cyan)',
                                zIndex: 2,
                            }} />
                            <div style={{
                                position: 'absolute',
                                top: '-5px',
                                right: '-5px',
                                width: '30px',
                                height: '30px',
                                borderTop: '3px solid var(--neon-magenta)',
                                borderRight: '3px solid var(--neon-magenta)',
                                borderRadius: '0 8px 0 0',
                                boxShadow: 'var(--glow-magenta)',
                                zIndex: 2,
                            }} />
                            <div style={{
                                position: 'absolute',
                                bottom: '-5px',
                                left: '-5px',
                                width: '30px',
                                height: '30px',
                                borderBottom: '3px solid var(--neon-purple)',
                                borderLeft: '3px solid var(--neon-purple)',
                                borderRadius: '0 0 0 8px',
                                boxShadow: 'var(--glow-purple)',
                                zIndex: 2,
                            }} />
                            <div style={{
                                position: 'absolute',
                                bottom: '-5px',
                                right: '-5px',
                                width: '30px',
                                height: '30px',
                                borderBottom: '3px solid var(--neon-cyan)',
                                borderRight: '3px solid var(--neon-cyan)',
                                borderRadius: '0 0 8px 0',
                                boxShadow: 'var(--glow-cyan)',
                                zIndex: 2,
                            }} />

                            {/* Main Image */}
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                style={{
                                    position: 'relative',
                                    width: '100%',
                                    aspectRatio: '1',
                                    borderRadius: '16px',
                                    overflow: 'hidden',
                                    background: 'linear-gradient(135deg, rgba(0, 255, 245, 0.1), rgba(180, 0, 255, 0.1))',
                                    zIndex: 1,
                                }}
                            >
                                {/* Image or Placeholder */}
                                <img
                                    src={personalInfo.about.image}
                                    alt={personalInfo.name}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        objectPosition: 'top center',
                                        filter: 'grayscale(20%)',
                                        transition: 'all 0.3s ease',
                                    }}
                                    onError={(e) => {
                                        // Fallback placeholder if image doesn't load
                                        e.currentTarget.style.display = 'none'
                                        e.currentTarget.parentElement!.innerHTML = `
                      <div style="
                        width: 100%;
                        height: 100%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        background: linear-gradient(135deg, rgba(0, 255, 245, 0.1), rgba(180, 0, 255, 0.1));
                        font-family: var(--font-heading);
                        font-size: 6rem;
                        color: var(--neon-cyan);
                      ">
                        👨‍💻
                      </div>
                    `
                                    }}
                                />

                                {/* Hologram overlay effect */}
                                <motion.div
                                    animate={{
                                        opacity: [0.1, 0.2, 0.1],
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: 'easeInOut',
                                    }}
                                    style={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        right: 0,
                                        bottom: 0,
                                        background: 'linear-gradient(180deg, transparent 0%, rgba(0, 255, 245, 0.1) 50%, transparent 100%)',
                                        pointerEvents: 'none',
                                    }}
                                />

                                {/* Scan line effect */}
                                <motion.div
                                    animate={{
                                        top: ['-10%', '110%'],
                                    }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        ease: 'linear',
                                    }}
                                    style={{
                                        position: 'absolute',
                                        left: 0,
                                        right: 0,
                                        height: '3px',
                                        background: 'linear-gradient(90deg, transparent, var(--neon-cyan), transparent)',
                                        boxShadow: '0 0 10px var(--neon-cyan)',
                                        pointerEvents: 'none',
                                    }}
                                />
                            </motion.div>

                            {/* Status Badge */}
                            <motion.div
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5, type: 'spring' }}
                                style={{
                                    position: 'absolute',
                                    bottom: '20px',
                                    right: '-15px',
                                    padding: '10px 20px',
                                    background: 'rgba(10, 10, 15, 0.95)',
                                    border: '2px solid var(--neon-green)',
                                    borderRadius: '30px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    zIndex: 3,
                                    boxShadow: '0 0 20px rgba(0, 255, 102, 0.3)',
                                }}
                            >
                                <motion.div
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                    style={{
                                        width: '10px',
                                        height: '10px',
                                        borderRadius: '50%',
                                        background: 'var(--neon-green)',
                                        boxShadow: '0 0 10px var(--neon-green)',
                                    }}
                                />
                                <span style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '0.8rem',
                                    color: 'var(--neon-green)',
                                    fontWeight: 600,
                                }}>
                                    AVAILABLE
                                </span>
                            </motion.div>
                        </div>

                        {/* Quick Stats */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(2, 1fr)',
                            gap: '15px',
                        }}>
                            {[
                                { value: '5+', label: 'Years Exp' },
                                { value: '50+', label: 'Projects' },
                                { value: '500+', label: 'Students' },
                                { value: '10+', label: 'Awards' },
                            ].map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 + index * 0.1 }}
                                    whileHover={{
                                        scale: 1.05,
                                        borderColor: 'var(--neon-cyan)',
                                    }}
                                    style={{
                                        padding: '20px',
                                        background: 'rgba(18, 18, 26, 0.8)',
                                        border: '1px solid rgba(0, 255, 245, 0.2)',
                                        borderRadius: '12px',
                                        textAlign: 'center',
                                        backdropFilter: 'blur(10px)',
                                        cursor: 'default',
                                        transition: 'all 0.3s ease',
                                    }}
                                >
                                    <div style={{
                                        fontFamily: 'var(--font-heading)',
                                        fontSize: '1.8rem',
                                        fontWeight: 700,
                                        color: 'var(--neon-cyan)',
                                        textShadow: 'var(--glow-cyan)',
                                    }}>
                                        {stat.value}
                                    </div>
                                    <div style={{
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '0.75rem',
                                        color: 'var(--text-muted)',
                                        marginTop: '5px',
                                        letterSpacing: '1px',
                                    }}>
                                        {stat.label}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Download CV Button */}
                        <motion.a
                            href="/cv.pdf"
                            download
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '10px',
                                marginTop: '20px',
                                padding: '15px 30px',
                                background: 'transparent',
                                border: '2px solid var(--neon-magenta)',
                                borderRadius: '8px',
                                color: 'var(--neon-magenta)',
                                fontFamily: 'var(--font-heading)',
                                fontSize: '0.9rem',
                                fontWeight: 600,
                                letterSpacing: '2px',
                                textDecoration: 'none',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(255, 0, 255, 0.1)'
                                e.currentTarget.style.boxShadow = 'var(--glow-magenta)'
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'transparent'
                                e.currentTarget.style.boxShadow = 'none'
                            }}
                        >
                            <span>📄</span>
                            DOWNLOAD CV
                        </motion.a>
                    </motion.div>

                    {/* Right Side - Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        {/* Tab Navigation */}
                        <div style={{
                            display: 'flex',
                            gap: '10px',
                            marginBottom: '30px',
                            flexWrap: 'wrap',
                        }}>
                            {[
                                { id: 'about', label: 'About Me', icon: '👤' },
                                { id: 'skills', label: 'Tech Stack', icon: '⚡' },
                                { id: 'interests', label: 'Interests', icon: '🎯' },
                            ].map((tab) => (
                                <motion.button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as any)}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    style={{
                                        padding: '12px 24px',
                                        background: activeTab === tab.id
                                            ? 'rgba(0, 255, 245, 0.1)'
                                            : 'transparent',
                                        border: `2px solid ${activeTab === tab.id
                                            ? 'var(--neon-cyan)'
                                            : 'rgba(255, 255, 255, 0.1)'}`,
                                        borderRadius: '8px',
                                        color: activeTab === tab.id
                                            ? 'var(--neon-cyan)'
                                            : 'var(--text-secondary)',
                                        fontFamily: 'var(--font-heading)',
                                        fontSize: '0.85rem',
                                        fontWeight: 500,
                                        letterSpacing: '1px',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        transition: 'all 0.3s ease',
                                        boxShadow: activeTab === tab.id
                                            ? 'var(--glow-cyan)'
                                            : 'none',
                                    }}
                                >
                                    <span>{tab.icon}</span>
                                    {tab.label}
                                </motion.button>
                            ))}
                        </div>

                        {/* Tab Content */}
                        <HologramCard glowColor="var(--neon-purple)">
                            {/* About Me Tab */}
                            {activeTab === 'about' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    {/* Short Bio */}
                                    <div style={{
                                        padding: '20px',
                                        background: 'rgba(180, 0, 255, 0.05)',
                                        border: '1px solid rgba(180, 0, 255, 0.2)',
                                        borderRadius: '12px',
                                        marginBottom: '25px',
                                        position: 'relative',
                                    }}>
                                        <span style={{
                                            position: 'absolute',
                                            top: '-12px',
                                            left: '20px',
                                            padding: '4px 12px',
                                            background: 'var(--secondary-bg)',
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '0.75rem',
                                            color: 'var(--neon-purple)',
                                            letterSpacing: '2px',
                                        }}>
                      // QUICK BIO
                                        </span>
                                        <p style={{
                                            fontFamily: 'var(--font-body)',
                                            fontSize: '1.1rem',
                                            color: 'var(--text-primary)',
                                            lineHeight: 1.8,
                                            fontStyle: 'italic',
                                        }}>
                                            "{personalInfo.about.shortBio}"
                                        </p>
                                    </div>

                                    {/* Main Description */}
                                    <div style={{ marginBottom: '30px' }}>
                                        <h4 style={{
                                            fontFamily: 'var(--font-heading)',
                                            fontSize: '0.9rem',
                                            fontWeight: 500,
                                            color: 'var(--text-muted)',
                                            letterSpacing: '2px',
                                            marginBottom: '15px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '10px',
                                        }}>
                                            <span style={{ color: 'var(--neon-cyan)' }}>◈</span>
                                            MY STORY
                                        </h4>
                                        <p style={{
                                            fontFamily: 'var(--font-body)',
                                            fontSize: '1rem',
                                            color: 'var(--text-secondary)',
                                            lineHeight: 1.9,
                                        }}>
                                            {personalInfo.about.description}
                                        </p>
                                    </div>

                                    <CircuitLine length="100%" />

                                    {/* Highlights */}
                                    <div style={{ marginTop: '25px', marginBottom: '25px' }}>
                                        <h4 style={{
                                            fontFamily: 'var(--font-heading)',
                                            fontSize: '0.9rem',
                                            fontWeight: 500,
                                            color: 'var(--text-muted)',
                                            letterSpacing: '2px',
                                            marginBottom: '15px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '10px',
                                        }}>
                                            <span style={{ color: 'var(--neon-magenta)' }}>◈</span>
                                            HIGHLIGHTS
                                        </h4>
                                        <div style={{
                                            display: 'grid',
                                            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                                            gap: '12px',
                                        }}>
                                            {personalInfo.about.highlights.map((highlight, index) => (
                                                <motion.div
                                                    key={index}
                                                    initial={{ opacity: 0, x: -20 }}
                                                    whileInView={{ opacity: 1, x: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ delay: index * 0.1 }}
                                                    style={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: '10px',
                                                        padding: '12px 15px',
                                                        background: 'rgba(255, 255, 255, 0.02)',
                                                        borderRadius: '8px',
                                                        borderLeft: '3px solid var(--neon-cyan)',
                                                    }}
                                                >
                                                    <span style={{ color: 'var(--neon-green)' }}>✓</span>
                                                    <span style={{
                                                        fontFamily: 'var(--font-body)',
                                                        fontSize: '0.9rem',
                                                        color: 'var(--text-secondary)',
                                                    }}>
                                                        {highlight}
                                                    </span>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Fun Facts */}
                                    <div>
                                        <h4 style={{
                                            fontFamily: 'var(--font-heading)',
                                            fontSize: '0.9rem',
                                            fontWeight: 500,
                                            color: 'var(--text-muted)',
                                            letterSpacing: '2px',
                                            marginBottom: '15px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '10px',
                                        }}>
                                            <span style={{ color: 'var(--neon-orange)' }}>◈</span>
                                            FUN FACTS
                                        </h4>
                                        <div style={{
                                            display: 'grid',
                                            gridTemplateColumns: 'repeat(2, 1fr)',
                                            gap: '12px',
                                        }}
                                            className="fun-facts-grid"
                                        >
                                            {personalInfo.about.funFacts.map((fact, index) => (
                                                <motion.div
                                                    key={index}
                                                    whileHover={{ scale: 1.02, x: 5 }}
                                                    style={{
                                                        padding: '15px',
                                                        background: 'rgba(255, 102, 0, 0.05)',
                                                        border: '1px solid rgba(255, 102, 0, 0.2)',
                                                        borderRadius: '8px',
                                                        fontFamily: 'var(--font-body)',
                                                        fontSize: '0.9rem',
                                                        color: 'var(--text-secondary)',
                                                        cursor: 'default',
                                                    }}
                                                >
                                                    {fact}
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {/* Skills Tab */}
                            {activeTab === 'skills' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    {Object.entries(skills).map(([category, skillList], categoryIndex) => (
                                        <div key={category} style={{ marginBottom: '25px' }}>
                                            <h4 style={{
                                                fontFamily: 'var(--font-heading)',
                                                fontSize: '0.85rem',
                                                fontWeight: 500,
                                                color: 'var(--neon-cyan)',
                                                letterSpacing: '2px',
                                                marginBottom: '15px',
                                                textTransform: 'uppercase',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '10px',
                                            }}>
                                                <span style={{
                                                    width: '8px',
                                                    height: '8px',
                                                    background: 'var(--neon-cyan)',
                                                    borderRadius: '50%',
                                                    boxShadow: 'var(--glow-cyan)',
                                                }} />
                                                {category}
                                            </h4>
                                            <div style={{
                                                display: 'flex',
                                                flexWrap: 'wrap',
                                                gap: '10px',
                                            }}>
                                                {skillList.map((skill, skillIndex) => (
                                                    <motion.span
                                                        key={skill}
                                                        initial={{ opacity: 0, scale: 0.8 }}
                                                        whileInView={{ opacity: 1, scale: 1 }}
                                                        viewport={{ once: true }}
                                                        transition={{ delay: (categoryIndex * 0.1) + (skillIndex * 0.05) }}
                                                        whileHover={{
                                                            scale: 1.1,
                                                            background: 'rgba(0, 255, 245, 0.2)',
                                                            borderColor: 'var(--neon-cyan)',
                                                        }}
                                                        style={{
                                                            padding: '8px 16px',
                                                            background: 'rgba(255, 255, 255, 0.05)',
                                                            border: '1px solid rgba(255, 255, 255, 0.1)',
                                                            borderRadius: '20px',
                                                            fontFamily: 'var(--font-mono)',
                                                            fontSize: '0.8rem',
                                                            color: 'var(--text-secondary)',
                                                            cursor: 'default',
                                                            transition: 'all 0.3s ease',
                                                        }}
                                                    >
                                                        {skill}
                                                    </motion.span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </motion.div>
                            )}

                            {/* Interests Tab */}
                            {activeTab === 'interests' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    {/* Interests */}
                                    <div style={{ marginBottom: '30px' }}>
                                        <h4 style={{
                                            fontFamily: 'var(--font-heading)',
                                            fontSize: '0.9rem',
                                            fontWeight: 500,
                                            color: 'var(--text-muted)',
                                            letterSpacing: '2px',
                                            marginBottom: '20px',
                                        }}>
                                            AREAS OF INTEREST
                                        </h4>
                                        <div style={{
                                            display: 'grid',
                                            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                                            gap: '15px',
                                        }}>
                                            {personalInfo.about.interests.map((interest, index) => (
                                                <motion.div
                                                    key={interest}
                                                    initial={{ opacity: 0, y: 20 }}
                                                    whileInView={{ opacity: 1, y: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ delay: index * 0.1 }}
                                                    whileHover={{
                                                        scale: 1.05,
                                                        borderColor: 'var(--neon-magenta)',
                                                    }}
                                                    style={{
                                                        padding: '20px',
                                                        background: 'rgba(255, 0, 255, 0.05)',
                                                        border: '1px solid rgba(255, 0, 255, 0.2)',
                                                        borderRadius: '12px',
                                                        textAlign: 'center',
                                                        cursor: 'default',
                                                        transition: 'all 0.3s ease',
                                                    }}
                                                >
                                                    <div style={{
                                                        fontSize: '2rem',
                                                        marginBottom: '10px',
                                                    }}>
                                                        {index === 0 && '🤖'}
                                                        {index === 1 && '☁️'}
                                                        {index === 2 && '🏗️'}
                                                        {index === 3 && '👨‍🏫'}
                                                        {index === 4 && '💻'}
                                                    </div>
                                                    <span style={{
                                                        fontFamily: 'var(--font-body)',
                                                        fontSize: '0.95rem',
                                                        color: 'var(--text-primary)',
                                                    }}>
                                                        {interest}
                                                    </span>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>

                                    <CircuitLine length="100%" />

                                    {/* Languages */}
                                    <div style={{ marginTop: '25px' }}>
                                        <h4 style={{
                                            fontFamily: 'var(--font-heading)',
                                            fontSize: '0.9rem',
                                            fontWeight: 500,
                                            color: 'var(--text-muted)',
                                            letterSpacing: '2px',
                                            marginBottom: '20px',
                                        }}>
                                            LANGUAGES
                                        </h4>
                                        <div style={{
                                            display: 'grid',
                                            gridTemplateColumns: 'repeat(3, 1fr)',
                                            gap: '15px',
                                        }}
                                            className="languages-grid"
                                        >
                                            {personalInfo.about.languages.map((lang, index) => (
                                                <motion.div
                                                    key={lang.name}
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    whileInView={{ opacity: 1, scale: 1 }}
                                                    viewport={{ once: true }}
                                                    transition={{ delay: index * 0.1 }}
                                                    style={{
                                                        padding: '20px',
                                                        background: 'rgba(0, 255, 245, 0.03)',
                                                        border: '1px solid rgba(0, 255, 245, 0.2)',
                                                        borderRadius: '12px',
                                                        textAlign: 'center',
                                                    }}
                                                >
                                                    <div style={{
                                                        fontFamily: 'var(--font-heading)',
                                                        fontSize: '1.1rem',
                                                        fontWeight: 600,
                                                        color: 'var(--text-primary)',
                                                        marginBottom: '5px',
                                                    }}>
                                                        {lang.name}
                                                    </div>
                                                    <div style={{
                                                        fontFamily: 'var(--font-mono)',
                                                        fontSize: '0.75rem',
                                                        color: 'var(--neon-cyan)',
                                                        letterSpacing: '1px',
                                                    }}>
                                                        {lang.level}
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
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
        
        @media (max-width: 1024px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
        
        @media (max-width: 768px) {
          .section-title {
            font-size: 2rem;
          }
          
          .fun-facts-grid {
            grid-template-columns: 1fr !important;
          }
          
          .languages-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </section>
    )
}

export default AboutSection