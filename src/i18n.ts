import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: {
    translation: {
      hero_title: "AI Aerial Intelligence",
      hero_tagline: "Revolutionizing Autonomous Aerial Intelligence",
      launch_dashboard: "Launch Dashboard",
      about_title: "About the System",
      features_ai: "AI",
      features_swarm: "Swarm",
      features_disaster: "Disaster Mapping",
      features_security: "Security",
      dashboard: "Dashboard",
      live_monitoring: "Live Monitoring",
      analytics: "Analytics",
      explainability: "AI Explainability",
      swarm_control: "Swarm Control",
      simulation: "Simulation",
      reports: "Reports",
      security: "Security",
      settings: "Settings",
      logout: "Logout",
      high_risk: "High Risk",
      medium_alert: "Medium Alert",
      safe_zone: "Safe Zone",
      view_details: "View Details",
      download_report: "Download Report",
      filter_by_date: "Filter by Date",
      login_title: "Sign in to AI Aerial",
      login_subtitle: "Access your autonomous aerial intelligence dashboard",
      email: "Email",
      password: "Password",
      remember_me: "Remember me",
      sign_in: "Sign In",
      back_to_landing: "Back to landing page",
    }
  },
  ta: {
    translation: {
      hero_title: "AI வான்வழி நுண்ணறிவு",
      hero_tagline: "தன்னியக்க வான்வழி நுண்ணறிவை புரட்சிகரமாக்குதல்",
      launch_dashboard: "டாஷ்போர்டைத் தொடங்கு",
      about_title: "கணினி பற்றி",
      features_ai: "AI",
      features_swarm: "கூட்டம்",
      features_disaster: "பேரிடர் மேப்பிங்",
      features_security: "பாதுகாப்பு",
      dashboard: "டாஷ்போர்டு",
      live_monitoring: "நேரடி கண்காணிப்பு",
      analytics: "பகுப்பாய்வு",
      swarm_control: "கூட்டக் கட்டுப்பாடு",
      simulation: "சிமுலேஷன்",
      reports: "அறிக்கைகள்",
      security: "பாதுகாப்பு",
      settings: "அமைப்புகள்",
      logout: "வெளியேறு",
      high_risk: "உயர் அபாயம்",
      medium_alert: "நடுத்தர எச்சரிக்கை",
      safe_zone: "பாதுகாப்பு மண்டலம்",
      view_details: "விவரங்களைக் காண்க",
      download_report: "அறிக்கையைப் பதிவிறக்கு",
      filter_by_date: "தேதியின்படி வடிகட்டு",
      login_title: "AI Aerial இல் உள்நுழைக",
      login_subtitle: "உங்கள் தன்னியக்க வான்வழி நுண்ணறிவு டாஷ்போர்டை அணுகவும்",
      email: "மின்னஞ்சல்",
      password: "கடவுச்சொல்",
      remember_me: "என்னை நினைவில் கொள்",
      sign_in: "உள்நுழைக",
      back_to_landing: "முகப்பு பக்கத்துக்கு திரும்பு",
    }
  }
}

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false }
})

export default i18n
