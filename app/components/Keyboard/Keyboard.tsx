'use client'

import { useState } from 'react'
import { Key } from './Key'
import { persianLayout, englishLayout, numberLayout, KeyConfig } from './constants'
import { Globe, Type } from 'lucide-react'

interface KeyboardProps {
  onTextChange: (text: string) => void
  initialText?: string
}

type KeyboardMode = 'persian' | 'english' | 'numbers'

export function Keyboard({ onTextChange, initialText = '' }: KeyboardProps) {
  const [text, setText] = useState(initialText)
  const [mode, setMode] = useState<KeyboardMode>('persian')

  const handleKeyPress = (value: string, action?: string) => {
    let newText = text

    switch (action) {
      case 'backspace':
        newText = text.slice(0, -1)
        break
      case 'clear':
        newText = ''
        break
      case 'enter':
        newText = text + '\n'
        break
      case 'space':
        newText = text + ' '
        break
      case 'language':
        if (mode === 'persian') setMode('english')
        else if (mode === 'english') setMode('numbers')
        else setMode('persian')
        return
      default:
        newText = text + value
    }

    setText(newText)
    onTextChange(newText)
  }

  const getCurrentLayout = (): KeyConfig[][] => {
    switch (mode) {
      case 'english':
        return englishLayout
      case 'numbers':
        return numberLayout
      default:
        return persianLayout
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3 space-x-reverse">
          <div className="p-2 bg-slate-800 rounded-lg">
            <Type className="w-5 h-5 text-slate-300" />
          </div>
          <div>
            <h3 className="font-semibold">کیبورد {mode === 'persian' ? 'فارسی' : mode === 'english' ? 'انگلیسی' : 'اعداد'}</h3>
            <p className="text-sm text-slate-400">برای تایپ متن استفاده کنید</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 space-x-reverse">
          <button
            onClick={() => setMode('persian')}
            className={`px-3 py-1 rounded-lg transition-all ${mode === 'persian' ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
          >
            فارسی
          </button>
          <button
            onClick={() => setMode('english')}
            className={`px-3 py-1 rounded-lg transition-all ${mode === 'english' ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
          >
            English
          </button>
          <button
            onClick={() => setMode('numbers')}
            className={`px-3 py-1 rounded-lg transition-all ${mode === 'numbers' ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
          >
            123
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-2 p-4 glass-effect rounded-2xl">
        {getCurrentLayout().map((row, rowIndex) => (
          <div key={rowIndex} className="col-span-12 grid grid-cols-12 gap-2">
            {row.map((keyConfig, keyIndex) => (
              <div 
                key={keyIndex} 
                className={`${keyConfig.className || 'col-span-1'}`}
              >
                <Key config={keyConfig} onPress={handleKeyPress} />
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="text-center text-sm text-slate-400">
        <div className="flex items-center justify-center space-x-2 space-x-reverse">
          <Globe className="w-4 h-4" />
          <span>زبان فعلی: {mode === 'persian' ? 'فارسی' : mode === 'english' ? 'انگلیسی' : 'اعداد'}</span>
        </div>
        <p className="mt-2">برای تغییر زبان از دکمه "123" یا "فا" استفاده کنید</p>
      </div>
    </div>
  )
}