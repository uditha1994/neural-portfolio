import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import emailjs from '@emailjs/browser'
import GlitchText from '../ui/GlitchText'
import NeonButton from '../ui/NeonButton'
import HologramCard from '../ui/HologramCard'
import { personalInfo } from '../../data/portfolioData'

const ContactSection: React.FC = () => {
    const formRef = useRef<HTMLFormElement>(null)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)

        try {
            // Replace with your EmailJS credentials
            await emailjs.sendForm(
                'YOUR_SERVICE_ID',
                'YOUR_TEMPLATE_ID',
                formRef.current!,
                'YOUR_PUBLIC_KEY'
            )
            setSubmitStatus('success')
            setFormData({ name: '', email: '', subject: '', message: '' })
        } catch (error) {
            setSubmitStatus('error')
        } finally {
            setIsSubmitting(false)
            setTimeout(() => setSubmitStatus('idle'), 5000)
        }
    }

    const inputStyles: React.CSSProperties = {
        width: '100%',
        padding: '15px 20px',
        background: 'rgba(18, 18, 26, 0.8)',
        border: '1px solid rgba(0, 255, 245, 0.2)',
        borderRadius: '8px',
        color: 'var(--text-primary)',
        fontFamily: 'var(--font-body)',
        fontSize: '1rem',
        outline: 'none',
        transition: 'all 0.3s ease',
    }

    return (
        <section id="contact" className="section">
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
                            color: 'var(--neon-blue)',
                            fontSize: '0.9rem',
                            letterSpacing: '3px',
                            display: 'block',
                            marginBottom: '15px',
                        }}
                    >
                        {'<CONTACT />'}
                    </motion.span>

                    <GlitchText text="Get In Touch" tag="h2" className="section-title" />

                    <p style={{
                        fontFamily: 'var(--font-body)',
                        color: 'var(--text-secondary)',
                        fontSize: '1.1rem',
                        maxWidth: '600px',
                        margin: '20px auto 0',
                    }}>
                        Have a project in mind or want to collaborate? Feel free to reach out!
                    </p>
                </motion.div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1.5fr',
                    gap: '50px',
                    alignItems: 'start',
                }}
                    className="contact-grid"
                >
                    {/* Left Side - Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <HologramCard glowColor="var(--neon-blue)">
                            <h3 style={{
                                fontFamily: 'var(--font-heading)',
                                fontSize: '1.5rem',
                                fontWeight: 600,
                                color: 'var(--text-primary)',
                                marginBottom: '30px',
                            }}>
                                Contact Information
                            </h3>

                            {/* Contact Details */}
                            <div style={{ display: 'grid', gap: '25px', marginBottom: '40px' }}>
                                {[
                                    { icon: '📧', label: 'Email', value: personalInfo.email },
                                    { icon: '📱', label: 'Phone', value: personalInfo.phone },
                                    { icon: '📍', label: 'Location', value: personalInfo.location },
                                ].map((item, index) => (
                                    <motion.div
                                        key={item.label}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '15px',
                                        }}
                                    >
                                        <div style={{
                                            width: '50px',
                                            height: '50px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            background: 'rgba(0, 102, 255, 0.1)',
                                            border: '1px solid var(--neon-blue)',
                                            borderRadius: '12px',
                                            fontSize: '1.5rem',
                                        }}>
                                            {item.icon}
                                        </div>
                                        <div>
                                            <div style={{
                                                fontFamily: 'var(--font-mono)',
                                                fontSize: '0.8rem',
                                                color: 'var(--text-muted)',
                                                marginBottom: '4px',
                                            }}>
                                                {item.label}
                                            </div>
                                            <div style={{
                                                fontFamily: 'var(--font-body)',
                                                fontSize: '1rem',
                                                color: 'var(--text-primary)',
                                            }}>
                                                {item.value}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Social Links */}
                            <div>
                                <h4 style={{
                                    fontFamily: 'var(--font-heading)',
                                    fontSize: '0.9rem',
                                    fontWeight: 500,
                                    color: 'var(--text-muted)',
                                    letterSpacing: '2px',
                                    marginBottom: '20px',
                                }}>
                                    FIND ME ON
                                </h4>
                                <div style={{ display: 'flex', gap: '15px' }}>
                                    {Object.entries(personalInfo.social).map(([platform, url]) => (
                                        <motion.a
                                            key={platform}
                                            href={url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ scale: 1.1, y: -5 }}
                                            style={{
                                                width: '50px',
                                                height: '50px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                background: 'rgba(0, 102, 255, 0.05)',
                                                border: '1px solid rgba(0, 102, 255, 0.3)',
                                                borderRadius: '12px',
                                                color: 'var(--neon-blue)',
                                                textDecoration: 'none',
                                                fontSize: '1.3rem',
                                                transition: 'all 0.3s ease',
                                            }}
                                        >
                                            {platform === 'github' && '⌘'}
                                            {platform === 'linkedin' && '◉'}
                                            {platform === 'twitter' && '◈'}
                                        </motion.a>
                                    ))}
                                </div>
                            </div>
                        </HologramCard>

                        {/* Availability Status */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            style={{
                                marginTop: '30px',
                                padding: '20px',
                                background: 'rgba(0, 255, 102, 0.05)',
                                border: '1px solid var(--neon-green)',
                                borderRadius: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '15px',
                            }}
                        >
                            <motion.div
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                style={{
                                    width: '12px',
                                    height: '12px',
                                    borderRadius: '50%',
                                    background: 'var(--neon-green)',
                                    boxShadow: '0 0 10px var(--neon-green)',
                                }}
                            />
                            <div>
                                <div style={{
                                    fontFamily: 'var(--font-heading)',
                                    fontSize: '0.9rem',
                                    fontWeight: 600,
                                    color: 'var(--neon-green)',
                                }}>
                                    Available for Opportunities
                                </div>
                                <div style={{
                                    fontFamily: 'var(--font-mono)',
                                    fontSize: '0.8rem',
                                    color: 'var(--text-muted)',
                                }}>
                                    Open to freelance & full-time positions
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Side - Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <HologramCard glowColor="var(--neon-cyan)">
                            <form ref={formRef} onSubmit={handleSubmit}>
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: '1fr 1fr',
                                    gap: '20px',
                                    marginBottom: '20px',
                                }}
                                    className="form-row"
                                >
                                    <div>
                                        <label style={{
                                            display: 'block',
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '0.8rem',
                                            color: 'var(--text-muted)',
                                            marginBottom: '8px',
                                            letterSpacing: '1px',
                                        }}>
                                            YOUR NAME
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            placeholder="John Doe"
                                            style={inputStyles}
                                            onFocus={(e) => {
                                                e.target.style.borderColor = 'var(--neon-cyan)'
                                                e.target.style.boxShadow = 'var(--glow-cyan)'
                                            }}
                                            onBlur={(e) => {
                                                e.target.style.borderColor = 'rgba(0, 255, 245, 0.2)'
                                                e.target.style.boxShadow = 'none'
                                            }}
                                        />
                                    </div>
                                    <div>
                                        <label style={{
                                            display: 'block',
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '0.8rem',
                                            color: 'var(--text-muted)',
                                            marginBottom: '8px',
                                            letterSpacing: '1px',
                                        }}>
                                            YOUR EMAIL
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            placeholder="john@example.com"
                                            style={inputStyles}
                                            onFocus={(e) => {
                                                e.target.style.borderColor = 'var(--neon-cyan)'
                                                e.target.style.boxShadow = 'var(--glow-cyan)'
                                            }}
                                            onBlur={(e) => {
                                                e.target.style.borderColor = 'rgba(0, 255, 245, 0.2)'
                                                e.target.style.boxShadow = 'none'
                                            }}
                                        />
                                    </div>
                                </div>

                                <div style={{ marginBottom: '20px' }}>
                                    <label style={{
                                        display: 'block',
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '0.8rem',
                                        color: 'var(--text-muted)',
                                        marginBottom: '8px',
                                        letterSpacing: '1px',
                                    }}>
                                        SUBJECT
                                    </label>
                                    <input
                                        type="text"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        placeholder="Project Collaboration"
                                        style={inputStyles}
                                        onFocus={(e) => {
                                            e.target.style.borderColor = 'var(--neon-cyan)'
                                            e.target.style.boxShadow = 'var(--glow-cyan)'
                                        }}
                                        onBlur={(e) => {
                                            e.target.style.borderColor = 'rgba(0, 255, 245, 0.2)'
                                            e.target.style.boxShadow = 'none'
                                        }}
                                    />
                                </div>

                                <div style={{ marginBottom: '30px' }}>
                                    <label style={{
                                        display: 'block',
                                        fontFamily: 'var(--font-mono)',
                                        fontSize: '0.8rem',
                                        color: 'var(--text-muted)',
                                        marginBottom: '8px',
                                        letterSpacing: '1px',
                                    }}>
                                        MESSAGE
                                    </label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        placeholder="Tell me about your project..."
                                        rows={6}
                                        style={{
                                            ...inputStyles,
                                            resize: 'vertical',
                                            minHeight: '150px',
                                        }}
                                        onFocus={(e) => {
                                            e.target.style.borderColor = 'var(--neon-cyan)'
                                            e.target.style.boxShadow = 'var(--glow-cyan)'
                                        }}
                                        onBlur={(e) => {
                                            e.target.style.borderColor = 'rgba(0, 255, 245, 0.2)'
                                            e.target.style.boxShadow = 'none'
                                        }}
                                    />
                                </div>

                                {/* Submit Button */}
                                <motion.button
                                    type="submit"
                                    disabled={isSubmitting}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    style={{
                                        width: '100%',
                                        padding: '18px',
                                        background: 'transparent',
                                        border: '2px solid var(--neon-cyan)',
                                        borderRadius: '8px',
                                        color: 'var(--neon-cyan)',
                                        fontFamily: 'var(--font-heading)',
                                        fontSize: '1rem',
                                        fontWeight: 600,
                                        letterSpacing: '3px',
                                        cursor: isSubmitting ? 'wait' : 'pointer',
                                        transition: 'all 0.3s ease',
                                        position: 'relative',
                                        overflow: 'hidden',
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = 'rgba(0, 255, 245, 0.1)'
                                        e.currentTarget.style.boxShadow = 'var(--glow-cyan)'
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = 'transparent'
                                        e.currentTarget.style.boxShadow = 'none'
                                    }}
                                >
                                    {isSubmitting ? (
                                        <span>TRANSMITTING...</span>
                                    ) : (
                                        <span>SEND MESSAGE ⚡</span>
                                    )}
                                </motion.button>

                                {/* Status Messages */}
                                {submitStatus === 'success' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        style={{
                                            marginTop: '20px',
                                            padding: '15px',
                                            background: 'rgba(0, 255, 102, 0.1)',
                                            border: '1px solid var(--neon-green)',
                                            borderRadius: '8px',
                                            color: 'var(--neon-green)',
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '0.9rem',
                                            textAlign: 'center',
                                        }}
                                    >
                                        ✓ Message sent successfully! I'll get back to you soon.
                                    </motion.div>
                                )}

                                {submitStatus === 'error' && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        style={{
                                            marginTop: '20px',
                                            padding: '15px',
                                            background: 'rgba(255, 0, 0, 0.1)',
                                            border: '1px solid #ff4444',
                                            borderRadius: '8px',
                                            color: '#ff4444',
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '0.9rem',
                                            textAlign: 'center',
                                        }}
                                    >
                                        ✗ Failed to send message. Please try again.
                                    </motion.div>
                                )}
                            </form>
                        </HologramCard>
                    </motion.div>
                </div>
            </div>

            <style>{`
        .section-title {
          font-size: 3rem;
          color: var(--text-primary);
        }
        
        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
        
        @media (max-width: 600px) {
          .form-row {
            grid-template-columns: 1fr !important;
          }
          
          .section-title {
            font-size: 2rem;
          }
        }
      `}</style>
        </section>
    )
}

export default ContactSection