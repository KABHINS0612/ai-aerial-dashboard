import { useTranslation } from 'react-i18next'
import { Globe } from 'lucide-react'
import './LanguageToggle.css'

export default function LanguageToggle() {
  const { i18n } = useTranslation()

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'ta' : 'en')
  }

  return (
    <button className="lang-toggle glass" onClick={toggleLanguage} title="Toggle Language">
      <Globe size={18} />
      <span>{i18n.language.toUpperCase()}</span>
    </button>
  )
}
