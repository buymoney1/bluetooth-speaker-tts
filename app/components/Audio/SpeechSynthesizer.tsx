'use client'

import { useState, useEffect } from 'react'
import { Volume2, VolumeX, Play, Pause, RotateCcw } from 'lucide-react'

interface SpeechSynthesizerProps {
  text: string
  language?: 'fa-IR' | 'en-US'
  onPlay?: () => void
}

export function SpeechSynthesizer({ text, language = 'fa-IR', onPlay }: SpeechSynthesizerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [volume, setVolume] = useState(1)
  const [voicesReady, setVoicesReady] = useState(false)

  useEffect(() => {
    // بارگیری voiceها
    const loadVoices = () => {
      const voices = speechSynthesis.getVoices()
      if (voices.length > 0) {
        setVoicesReady(true)
      }
    }

    loadVoices()
    speechSynthesis.onvoiceschanged = loadVoices

    return () => {
      speechSynthesis.onvoiceschanged = null
    }
  }, [])

  const handlePlay = () => {
    if (!text.trim() || !voicesReady) return

    if (speechSynthesis.speaking && !isPaused) {
      speechSynthesis.pause()
      setIsPlaying(false)
      setIsPaused(true)
      return
    }

    if (isPaused) {
      speechSynthesis.resume()
      setIsPlaying(true)
      setIsPaused(false)
    } else {
      // توقف صوت قبلی
      speechSynthesis.cancel()

      // ایجاد utterance جدید
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = language
      utterance.volume = volume
      utterance.rate = 1
      utterance.pitch = 1

      // پیدا کردن voice مناسب
      const voices = speechSynthesis.getVoices()
      const persianVoice = voices.find(voice => 
        voice.lang === 'fa-IR' || voice.lang.startsWith('fa-')
      )
      
      if (persianVoice && language === 'fa-IR') {
        utterance.voice = persianVoice
      }

      // رویدادها
      utterance.onstart = () => {
        setIsPlaying(true)
        setIsPaused(false)
        if (onPlay) onPlay()
      }

      utterance.onend = () => {
        setIsPlaying(false)
        setIsPaused(false)
      }

      utterance.onerror = (event) => {
        console.error('خطا در پخش صدا:', event)
        setIsPlaying(false)
        setIsPaused(false)
      }

      // شروع پخش
      speechSynthesis.speak(utterance)
    }
  }

  const handleStop = () => {
    speechSynthesis.cancel()
    setIsPlaying(false)
    setIsPaused(false)
  }

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume)
    // حجم صدا را برای utteranceهای بعدی تنظیم می‌کند
    // برای تغییر volume در حین پخش نیاز به کد پیچیده‌تری داریم
  }

  return (
    <div className="space-y-4 p-4 bg-gray-800/50 rounded-xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 space-x-reverse">
          <button
            onClick={handlePlay}
            disabled={!text.trim() || !voicesReady}
            className={`p-3 rounded-full transition-all ${!text.trim() || !voicesReady ? 'bg-gray-700 cursor-not-allowed' : isPlaying && !isPaused ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-green-500 hover:bg-green-600'}`}
          >
            {isPlaying && !isPaused ? (
              <Pause className="w-6 h-6 text-white" />
            ) : (
              <Play className="w-6 h-6 text-white" />
            )}
          </button>

          <button
            onClick={handleStop}
            disabled={!isPlaying && !isPaused}
            className="p-3 bg-red-500/20 text-red-400 rounded-full hover:bg-red-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RotateCcw className="w-6 h-6" />
          </button>
        </div>

        <div className="flex items-center space-x-3 space-x-reverse">
          <VolumeX className="w-5 h-5 text-gray-400" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
            className="w-24 accent-green-500"
          />
          <Volume2 className="w-5 h-5 text-gray-400" />
        </div>
      </div>

      <div className="space-y-2">
        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-green-500 to-blue-500 rounded-full transition-all duration-300"
            style={{ width: isPlaying ? '100%' : '0%' }}
          />
        </div>
        
        <div className="flex justify-between text-sm text-gray-400">
          <div className="flex items-center space-x-2 space-x-reverse">
            <div className={`w-2 h-2 rounded-full ${voicesReady ? 'bg-green-500' : 'bg-yellow-500 animate-pulse'}`} />
            <span>{voicesReady ? 'صداها آماده' : 'در حال بارگذاری صداها...'}</span>
          </div>
          <span>زبان: {language === 'fa-IR' ? 'فارسی' : 'انگلیسی'}</span>
        </div>
      </div>

      {!voicesReady && (
        <div className="text-sm text-yellow-500 bg-yellow-500/10 p-2 rounded-lg">
          ⚠️ در حال بارگذاری صداها. لطفا چند ثانیه صبر کنید...
        </div>
      )}
    </div>
  )
}