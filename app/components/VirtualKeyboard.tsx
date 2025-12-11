'use client'

import { useState } from 'react'
import { Delete, CornerDownLeft, Zap } from 'lucide-react'

interface VirtualKeyboardProps {
  onTextChange: (text: string) => void
}

export default function VirtualKeyboard({ onTextChange }: VirtualKeyboardProps) {
  const [text, setText] = useState('')
  const [isPersian, setIsPersian] = useState(true)

  const persianKeys = [
    ['ض', 'ص', 'ث', 'ق', 'ف', 'غ', 'ع', 'ه', 'خ', 'ح', 'ج', 'چ'],
    ['ش', 'س', 'ی', 'ب', 'ل', 'ا', 'ت', 'ن', 'م', 'ک', 'گ', 'پ'],
    ['ظ', 'ط', 'ز', 'ر', 'ذ', 'د', 'ئ', 'و', '.', ',', '؟'],
  ]

  const englishKeys = [
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm', '.', ',', '?'],
  ]

  const numbers = ['۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹', '۰']

  const handleKeyPress = (key: string) => {
    const newText = text + key
    setText(newText)
    onTextChange(newText)
  }

  const handleBackspace = () => {
    const newText = text.slice(0, -1)
    setText(newText)
    onTextChange(newText)
  }

  const handleSpace = () => {
    const newText = text + ' '
    setText(newText)
    onTextChange(newText)
  }

  const handleClear = () => {
    setText('')
    onTextChange('')
  }

  const handleEnter = () => {
    const newText = text + '\n'
    setText(newText)
    onTextChange(newText)
  }

  const currentKeys = isPersian ? persianKeys : englishKeys

  return (
    <div className="space-y-6">
      {/* کلیدهای تابعی */}
      <div className="flex flex-wrap gap-3 mb-6">
        <button
          onClick={() => setIsPersian(!isPersian)}
          className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl font-bold hover:opacity-90 transition-all flex items-center space-x-2 space-x-reverse"
        >
          <Zap className="w-5 h-5" />
          <span>{isPersian ? 'Switch to English' : 'تغییر به فارسی'}</span>
        </button>

        <button
          onClick={handleClear}
          className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl font-bold hover:opacity-90 transition-all"
        >
          پاک کردن همه
        </button>

        <button
          onClick={handleSpace}
          className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl font-bold hover:opacity-90 transition-all"
        >
          Space (فاصله)
        </button>

        <button
          onClick={handleEnter}
          className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl font-bold hover:opacity-90 transition-all flex items-center space-x-2 space-x-reverse"
        >
          <CornerDownLeft className="w-5 h-5" />
          <span>Enter</span>
        </button>
      </div>

      {/* صفحه کلید حروف */}
      <div className="space-y-4">
        {currentKeys.map((row, rowIndex) => (
          <div key={rowIndex} className="flex justify-center gap-2">
            {row.map((key) => (
              <button
                key={key}
                onClick={() => handleKeyPress(key)}
                className="w-14 h-14 bg-gray-700 hover:bg-gray-600 active:scale-95 rounded-xl font-bold text-lg transition-all"
              >
                {key}
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* ردیف پایینی */}
      <div className="flex justify-center gap-4">
        {/* اعداد فارسی */}
        <div className="flex gap-2">
          {numbers.map((num) => (
            <button
              key={num}
              onClick={() => handleKeyPress(num)}
              className="w-14 h-14 bg-gray-700 hover:bg-gray-600 active:scale-95 rounded-xl font-bold text-lg transition-all"
            >
              {num}
            </button>
          ))}
        </div>

        {/* کلید Backspace */}
        <button
          onClick={handleBackspace}
          className="w-28 h-14 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 active:scale-95 rounded-xl font-bold flex items-center justify-center space-x-2 space-x-reverse transition-all"
        >
          <Delete className="w-6 h-6" />
          <span>پاک کردن</span>
        </button>
      </div>

      {/* وضعیت زبان */}
      <div className="text-center pt-4">
        <div className="inline-flex items-center space-x-2 space-x-reverse bg-gray-800 px-4 py-2 rounded-full">
          <div className={`w-3 h-3 rounded-full ${isPersian ? 'bg-green-400' : 'bg-blue-400'}`}></div>
          <span className="font-bold">
            {isPersian ? 'حالت فارسی' : 'English Mode'}
          </span>
        </div>
      </div>
    </div>
  )
}