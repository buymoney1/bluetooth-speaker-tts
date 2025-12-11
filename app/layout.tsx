import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'بلوتوث اسپیکر TTS | تبدیل متن به صوت',
  description: 'تبدیل متن فارسی و انگلیسی به صوت و ارسال به اسپیکر بلوتوث',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className="bg-gradient-to-br from-gray-900 to-black text-white min-h-screen">
        <main className="container mx-auto px-4 py-8">
          <header className="mb-10 text-center">
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">
              بلوتوث اسپیکر TTS
            </h1>
            <p className="text-gray-400">تبدیل متن به صوت و ارسال مستقیم به اسپیکر بلوتوث</p>
          </header>
          {children}
        </main>
      </body>
    </html>
  )
}