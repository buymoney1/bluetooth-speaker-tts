'use client'

import { useState } from 'react'

import VirtualKeyboard from './components/VirtualKeyboard'
import TextDisplay from './components/TextDisplay'
import { Volume2, Bluetooth, Keyboard } from 'lucide-react'
import BluetoothConnector from './components/Bluetooth/BluetoothConnector'

export default function Home() {
  const [text, setText] = useState('')
  const [isConnected, setIsConnected] = useState(false)
  const [deviceName, setDeviceName] = useState('')

  const handleTextChange = (newText: string) => {
    setText(newText)
  }

  const handleConnectionChange = (connected: boolean, device?: string) => {
    setIsConnected(connected)
    if (device) setDeviceName(device)
  }

  const speakText = () => {
    if (!text.trim()) return
    
    // استفاده از Web Speech API برای پخش صدا
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'fa-IR'
      
      // تنظیمات صدا
      utterance.rate = 1
      utterance.pitch = 1
      utterance.volume = 1
      
      // یافتن voice فارسی
      const voices = speechSynthesis.getVoices()
      const persianVoice = voices.find(voice => 
        voice.lang === 'fa-IR' || voice.lang.startsWith('fa-')
      )
      
      if (persianVoice) {
        utterance.voice = persianVoice
      }
      
      speechSynthesis.speak(utterance)
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* وضعیت اتصال */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700">
          <div className="flex items-center space-x-3 space-x-reverse mb-4">
            <div className={`p-3 rounded-full ${isConnected ? 'bg-green-500/20' : 'bg-blue-500/20'}`}>
              <Bluetooth className={`w-6 h-6 ${isConnected ? 'text-green-400' : 'text-blue-400'}`} />
            </div>
            <div>
              <h3 className="font-bold">اتصال بلوتوث</h3>
              <p className="text-sm text-gray-400">
                {isConnected ? `متصل به: ${deviceName}` : 'آماده برای اتصال'}
              </p>
            </div>
          </div>
          <BluetoothConnector onConnectionChange={handleConnectionChange} />
        </div>

        <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700">
          <div className="flex items-center space-x-3 space-x-reverse mb-4">
            <div className="p-3 rounded-full bg-purple-500/20">
              <Keyboard className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <h3 className="font-bold">متن وارد شده</h3>
              <p className="text-sm text-gray-400">{text.length} کاراکتر</p>
            </div>
          </div>
          <TextDisplay text={text} />
        </div>

        <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700">
          <div className="flex items-center space-x-3 space-x-reverse mb-4">
            <div className="p-3 rounded-full bg-yellow-500/20">
              <Volume2 className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <h3 className="font-bold">کنترل پخش</h3>
              <p className="text-sm text-gray-400">پخش روی اسپیکر بلوتوث</p>
            </div>
          </div>
          <div className="space-y-4">
            <button
              onClick={speakText}
              disabled={!text.trim() || !isConnected}
              className={`w-full py-3 rounded-xl font-bold transition-all ${!text.trim() || !isConnected ? 'bg-gray-700 cursor-not-allowed' : 'bg-gradient-to-r from-blue-500 to-green-500 hover:opacity-90'}`}
            >
              پخش صدا 🔊
            </button>
            
            <button
              onClick={() => speechSynthesis.cancel()}
              className="w-full py-3 bg-gray-700 rounded-xl font-bold hover:bg-gray-600 transition-all"
            >
              توقف پخش ⏹️
            </button>

            <button
              onClick={() => setText('')}
              className="w-full py-3 bg-red-500/20 text-red-400 rounded-xl font-bold hover:bg-red-500/30 transition-all"
            >
              پاک کردن متن 🗑️
            </button>
          </div>
        </div>
      </div>

      {/* صفحه کلید مجازی */}
      <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700">
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-2">صفحه کلید مجازی</h2>
          <p className="text-gray-400">متن خود را تایپ کنید (فارسی/انگلیسی)</p>
        </div>
        <VirtualKeyboard onTextChange={handleTextChange} />
      </div>

      {/* راهنما */}
      <div className="bg-gradient-to-r from-blue-900/20 to-green-900/20 rounded-2xl p-6 border border-blue-500/20">
        <h3 className="font-bold mb-4 text-lg">راهنمای استفاده:</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 space-x-reverse">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="font-medium">مرحله ۱</span>
            </div>
            <p className="text-gray-300">اسپیکر بلوتوث خود را روشن و قابل کشف کنید</p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-2 space-x-reverse">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="font-medium">مرحله ۲</span>
            </div>
            <p className="text-gray-300">با استفاده از دکمه "جستجوی بلوتوث" دستگاه را پیدا و وصل کنید</p>
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-2 space-x-reverse">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span className="font-medium">مرحله ۳</span>
            </div>
            <p className="text-gray-300">متن خود را تایپ و با دکمه "پخش صدا" روی اسپیکر بشنوید</p>
          </div>
        </div>
      </div>
    </div>
  )
}