'use client'

import { useState, useEffect, useRef } from 'react'
import { Volume2, VolumeX, Play, Pause, RotateCcw } from 'lucide-react'
import { TextToSpeech } from './TextToSpeech'

interface SpeechSynthesizerProps {
  text: string
  language?: 'fa-IR' | 'en-US'
  onPlay?: (audioUrl: string) => void
}

export function SpeechSynthesizer({ text, language = 'fa-IR', onPlay }: SpeechSynthesizerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [volume, setVolume] = useState(1)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const audioRef = useRef<HTMLAudioElement>(null)
  const tts = new TextToSpeech()

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  const handlePlay = async () => {
    if (!text.trim()) return

    try {
      if (!audioRef.current?.src || audioRef.current?.ended) {
        const audioUrl = await tts.synthesize(text, language)
        if (audioRef.current) {
          audioRef.current.src = audioUrl
          audioRef.current.load()
        }
        if (onPlay) onPlay(audioUrl)
      }

      if (audioRef.current) {
        if (isPaused) {
          await audioRef.current.play()
          setIsPaused(false)
        } else {
          await audioRef.current.play()
          setIsPlaying(true)
        }
      }
    } catch (error) {
      console.error('خطا در پخش صدا:', error)
    }
  }

  const handlePause = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      setIsPlaying(false)
      setIsPaused(true)
    }
  }

  const handleStop = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
      setIsPlaying(false)
      setIsPaused(false)
      setCurrentTime(0)
    }
  }

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime)
      setDuration(audioRef.current.duration || 0)
    }
  }

  const handleEnded = () => {
    setIsPlaying(false)
    setCurrentTime(0)
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  return (
    <div className="space-y-4">
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        onLoadedMetadata={() => {
          if (audioRef.current) {
            setDuration(audioRef.current.duration)
          }
        }}
        className="hidden"
      />

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 space-x-reverse">
          <button
            onClick={handlePlay}
            disabled={!text.trim()}
            className="p-3 bg-emerald-500 text-white rounded-full hover:bg-emerald-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
          </button>

          <button
            onClick={handlePause}
            disabled={!isPlaying}
            className="p-3 bg-amber-500/20 text-amber-400 rounded-full hover:bg-amber-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Pause className="w-6 h-6" />
          </button>

          <button
            onClick={handleStop}
            className="p-3 bg-slate-700 text-slate-300 rounded-full hover:bg-slate-600 transition-all"
          >
            <RotateCcw className="w-6 h-6" />
          </button>
        </div>

        <div className="flex items-center space-x-3 space-x-reverse">
          <VolumeX className="w-5 h-5 text-slate-400" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-24 accent-indigo-500"
          />
          <Volume2 className="w-5 h-5 text-slate-400" />
        </div>
      </div>

      <div className="space-y-2">
        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-full"
            style={{ width: `${(currentTime / duration) * 100 || 0}%` }}
          />
        </div>
        <div className="flex justify-between text-sm text-slate-400">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="text-sm text-slate-400">
        زبان: {language === 'fa-IR' ? 'فارسی' : 'انگلیسی'} | 
        طول متن: {text.length} کاراکتر
      </div>
    </div>
  )
}