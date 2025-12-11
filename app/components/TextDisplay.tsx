'use client'

interface TextDisplayProps {
  text: string
}

export default function TextDisplay({ text }: TextDisplayProps) {
  return (
    <div className="space-y-4">
      <div className="relative">
        <textarea
          value={text}
          readOnly
          className="w-full h-40 bg-gray-900 border border-gray-700 rounded-xl p-4 resize-none font-medium text-lg"
          placeholder="متن شما اینجا نمایش داده می‌شود..."
        />
        <div className="absolute bottom-4 left-4 text-sm text-gray-500">
          {text.length} کاراکتر
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-gray-900/50 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-blue-400">{text.length}</div>
          <div className="text-sm text-gray-400">کاراکتر</div>
        </div>
        <div className="bg-gray-900/50 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-green-400">
            {text.split(' ').filter(word => word.length > 0).length}
          </div>
          <div className="text-sm text-gray-400">کلمه</div>
        </div>
        <div className="bg-gray-900/50 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-yellow-400">
            {text.split('\n').length}
          </div>
          <div className="text-sm text-gray-400">خط</div>
        </div>
        <div className="bg-gray-900/50 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-purple-400">
            {Math.ceil(text.length / 140)}
          </div>
          <div className="text-sm text-gray-400">پیام</div>
        </div>
      </div>
    </div>
  )
}