'use client'

import { KeyConfig } from './constants'
import { Delete, CornerDownLeft, Space } from 'lucide-react'

interface KeyProps {
  config: KeyConfig
  onPress: (value: string, action?: string) => void
}

export function Key({ config, onPress }: KeyProps) {
  const handleClick = () => {
    onPress(config.value, config.action)
  }

  const renderLabel = () => {
    switch (config.action) {
      case 'backspace':
        return <Delete className="w-5 h-5" />
      case 'enter':
        return <CornerDownLeft className="w-5 h-5" />
      case 'space':
        return <Space className="w-5 h-5" />
      default:
        return config.label
    }
  }

  return (
    <button
      onClick={handleClick}
      className={`
        h-14 flex items-center justify-center rounded-xl
        transition-all duration-200 active:scale-95
        ${config.className || ''}
        ${config.type === 'action' 
          ? 'bg-slate-800 text-slate-300 hover:bg-slate-700 active:bg-slate-600' 
          : 'bg-slate-900 text-slate-200 hover:bg-slate-800 active:bg-slate-700'
        }
        ${config.action === 'space' ? 'col-span-3' : ''}
        ${config.action === 'language' ? 'bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30' : ''}
        ${config.action === 'clear' ? 'bg-rose-500/20 text-rose-400 hover:bg-rose-500/30' : ''}
        ${config.action === 'enter' ? 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30' : ''}
      `}
    >
      <span className="font-semibold text-sm md:text-base">
        {renderLabel()}
      </span>
    </button>
  )
}