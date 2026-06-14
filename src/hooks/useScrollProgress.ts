import { useState, useEffect } from 'react'

export const useScrollProgress = () => {
    const [progress, setProgress] = useState(0)
    const [currentSection, setCurrentSection] = useState(0)

    useEffect(() => {
        const handleScroll = () => {
            const totalHeight = document.documentElement.scrollHeight - window.innerHeight
            const scrollProgress = (window.scrollY / totalHeight) * 100
            setProgress(scrollProgress)

            const sections = document.querySelectorAll('.section')
            sections.forEach((section, index) => {
                const rect = section.getBoundingClientRect()
                if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
                    setCurrentSection(index)
                }
            })
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return { progress, currentSection }
}