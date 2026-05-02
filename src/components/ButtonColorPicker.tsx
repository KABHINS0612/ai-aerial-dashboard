import React from 'react'
import { useTheme } from '../contexts/ThemeContext'

const COLORS: { key: string; color: string; label: string }[] = [
    { key: 'blue', color: '#00d4ff', label: 'Blue' },
    { key: 'green', color: '#00ff88', label: 'Green' },
    { key: 'purple', color: '#b26bff', label: 'Purple' },
    { key: 'yellow', color: '#ffd000', label: 'Yellow' },
]

export default function ButtonColorPicker() {
    const { accent, setAccent } = useTheme()

    return (
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {COLORS.map(c => (
                <button
                    key={c.key}
                    title={c.label}
                    onClick={() => setAccent(c.color)}
                    style={{
                        width: 28,
                        height: 28,
                        borderRadius: 8,
                        border: accent === c.color ? '2px solid #fff' : '2px solid rgba(255,255,255,0.08)',
                        background: `linear-gradient(135deg, ${c.color}, ${c.color})`,
                        cursor: 'pointer'
                    }}
                />
            ))}
        </div>
    )
}
