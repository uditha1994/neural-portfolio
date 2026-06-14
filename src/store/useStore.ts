import { create } from 'zustand'

interface PortfolioState {
    activeSection: string
    isLoading: boolean
    cursorHover: boolean
    mousePosition: { x: number; y: number }
    setActiveSection: (section: string) => void
    setLoading: (loading: boolean) => void
    setCursorHover: (hover: boolean) => void
    setMousePosition: (pos: { x: number; y: number }) => void
}

export const useStore = create<PortfolioState>((set) => ({
    activeSection: 'home',
    isLoading: true,
    cursorHover: false,
    mousePosition: { x: 0, y: 0 },
    setActiveSection: (section) => set({ activeSection: section }),
    setLoading: (loading) => set({ isLoading: loading }),
    setCursorHover: (hover) => set({ cursorHover: hover }),
    setMousePosition: (pos) => set({ mousePosition: pos }),
}))