import { createContext, useContext, useState, ReactNode, useEffect } from 'react'

type Theme = 'dark' | 'light'

interface ThemeContextType {
  theme: Theme
  toggleTheme: () => void
  accent: string
  setAccent: (color: string) => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('theme') as Theme | null
    return saved || 'dark'
  })

  const [accent, setAccentState] = useState<string>(() => {
    return localStorage.getItem('accent') || '#00d4ff'
  })

  useEffect(() => {
    document.body.classList.toggle('light-theme', theme === 'light')
    localStorage.setItem('theme', theme)
    document.documentElement.style.setProperty('--btn-accent', accent)
    localStorage.setItem('accent', accent)
  }, [theme])

  useEffect(() => {
    document.documentElement.style.setProperty('--btn-accent', accent)
    localStorage.setItem('accent', accent)
  }, [accent])
  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')
  const setAccent = (color: string) => setAccentState(color)

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, accent, setAccent }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within ThemeProvider')
  return context
}
