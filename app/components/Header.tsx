'use client'

import { Bluetooth, Volume2, Mic } from 'lucide-react'

export function Header() {
  return (
    <header className="sticky top-0 z-50 glass-effect border-b border-slate-800">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="p-2 bg-indigo-500/20 rounded-lg">
              <Bluetooth className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold gradient-text">
                بلوتوث اسپیکر TTS
              </h1>
              <p className="text-sm text-slate-400">
                تبدیل متن به صوت و ارسال به اسپیکر بلوتوث
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4 space-x-reverse">
            <div className="flex items-center space-x-2 space-x-reverse text-sm">
              <div className="flex items-center space-x-1 space-x-reverse">
                <Mic className="w-4 h-4 text-emerald-400" />
                <span className="text-slate-300">پشتیبانی از فارسی</span>
              </div>
              <div className="w-px h-4 bg-slate-700" />
              <div className="flex items-center space-x-1 space-x-reverse">
                <Volume2 className="w-4 h-4 text-indigo-400" />
                <span className="text-slate-300">پخش بلوتوث</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}