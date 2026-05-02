import { useState } from 'react'
import { Mic } from 'lucide-react'
import './VoiceCommand.css'

const VOICE_COMMANDS = ['Start mission', 'Return drone', 'Emergency stop', 'Switch to manual']

export default function VoiceCommand() {
  const [listening, setListening] = useState(false)
  const [lastCommand, setLastCommand] = useState<string | null>(null)

  const toggleListening = () => {
    setListening(!listening)
    if (!listening) {
      setTimeout(() => {
        setLastCommand('Start mission')
      }, 1500)
    } else {
      setLastCommand(null)
    }
  }

  return (
    <div className="voice-command">
      <button
        className={`voice-btn glass ${listening ? 'listening' : ''}`}
        onClick={toggleListening}
        title="Voice Command"
      >
        <Mic size={20} />
        <span>{listening ? 'Listening...' : 'Voice'}</span>
      </button>
      {lastCommand && (
        <div className="voice-feedback glass">
          Command: "{lastCommand}"
        </div>
      )}
    </div>
  )
}
