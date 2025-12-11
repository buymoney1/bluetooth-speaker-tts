'use client'

import { useState, useEffect } from 'react'
import { Bluetooth, Search, XCircle, CheckCircle, AlertCircle } from 'lucide-react'

interface BluetoothConnectorProps {
  onConnectionChange: (connected: boolean, deviceName?: string) => void
}

export default function BluetoothConnector({ onConnectionChange }: BluetoothConnectorProps) {
  const [isScanning, setIsScanning] = useState(false)
  const [isConnected, setIsConnected] = useState(false)
  const [deviceName, setDeviceName] = useState('')
  const [error, setError] = useState('')
  const [isBluetoothSupported, setIsBluetoothSupported] = useState(false)

  useEffect(() => {
    // بررسی پشتیبانی مرورگر از Web Bluetooth API
    const checkBluetoothSupport = () => {
      if (typeof window !== 'undefined') {
        // بررسی با روش ایمن
        const isSupported = 'bluetooth' in navigator
        setIsBluetoothSupported(isSupported)
        
        if (!isSupported) {
          setError('مرورگر شما از Web Bluetooth API پشتیبانی نمی‌کند. لطفا از Chrome (نسخه 56+) یا Edge (نسخه 79+) استفاده کنید.')
        }
      }
    }

    checkBluetoothSupport()
  }, [])

  const scanForDevices = async () => {
    // بررسی مجدد پشتیبانی
    if (typeof window === 'undefined') {
      setError('این کد فقط در مرورگر قابل اجراست')
      return
    }

    if (!('bluetooth' in navigator)) {
      setError('Web Bluetooth API در این مرورگر پشتیبانی نمی‌شود')
      return
    }

    setIsScanning(true)
    setError('')

    try {
      console.log('درخواست دستگاه بلوتوث...')
      
      // استفاده از نوع any برای دور زدن خطای TypeScript
      const nav = navigator as any
      
      const device = await nav.bluetooth.requestDevice({
        acceptAllDevices: true,
        optionalServices: ['0000110e-0000-1000-8000-00805f9b34fb'] // A2DP سرویس صوتی
      })

      console.log('دستگاه انتخاب شد:', device.name)
      setDeviceName(device.name || 'دستگاه بلوتوث')

      // اتصال به دستگاه
      console.log('در حال اتصال...')
      if (device.gatt) {
        const server = await device.gatt.connect()
        
        if (server) {
          setIsConnected(true)
          setIsScanning(false)
          onConnectionChange(true, device.name || 'دستگاه بلوتوث')
          
          // گوش دادن به قطع شدن اتصال
          device.addEventListener('gattserverdisconnected', () => {
            setIsConnected(false)
            onConnectionChange(false)
            setError('اتصال قطع شد')
          })

          console.log('اتصال موفقیت‌آمیز بود!')
        }
      }
    } catch (err: any) {
      console.error('خطا:', err)
      setIsScanning(false)
      
      // مدیریت خطاهای مختلف
      if (err.name === 'NotFoundError') {
        setError('دستگاه بلوتوثی یافت نشد. لطفا مطمئن شوید:')
      } else if (err.name === 'SecurityError') {
        setError('خطای امنیتی. لطفا:')
      } else if (err.name === 'NetworkError') {
        setError('خطای شبکه. اتصال خود را بررسی کنید.')
      } else {
        setError(`خطا: ${err.message || 'خطای ناشناخته'}`)
      }
    }
  }

  const disconnectDevice = () => {
    setIsConnected(false)
    setDeviceName('')
    onConnectionChange(false)
    setError('')
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row gap-4">
        <button
          onClick={scanForDevices}
          disabled={isScanning || isConnected || !isBluetoothSupported}
          className={`flex-1 py-3 rounded-xl font-bold transition-all flex items-center justify-center space-x-2 space-x-reverse ${
            isScanning || isConnected || !isBluetoothSupported 
              ? 'bg-gray-700 cursor-not-allowed' 
              : 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600'
          }`}
        >
          {isScanning ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>در حال جستجو...</span>
            </>
          ) : (
            <>
              <Search className="w-5 h-5" />
              <span>{isConnected ? 'متصل شده' : 'جستجوی بلوتوث'}</span>
            </>
          )}
        </button>

        {isConnected && (
          <button
            onClick={disconnectDevice}
            className="py-3 px-6 bg-red-500/20 text-red-400 rounded-xl font-bold hover:bg-red-500/30 transition-all flex items-center justify-center space-x-2 space-x-reverse"
          >
            <XCircle className="w-5 h-5" />
            <span>قطع اتصال</span>
          </button>
        )}
      </div>

      {/* وضعیت اتصال */}
      {isConnected && (
        <div className="p-4 bg-gradient-to-r from-green-900/20 to-green-900/10 rounded-xl border border-green-500/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 space-x-reverse">
              <CheckCircle className="w-6 h-6 text-green-400" />
              <div>
                <p className="font-bold">{deviceName}</p>
                <p className="text-sm text-green-400">متصل ✓</p>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>
              <span className="text-sm mr-2">آنلاین</span>
            </div>
          </div>
        </div>
      )}

      {/* پیام خطا */}
      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
          <div className="flex items-start space-x-2 space-x-reverse">
            <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-red-400 font-medium mb-2">خطا در اتصال</p>
              <p className="text-sm text-red-300">{error}</p>
              
              {error.includes('یافت نشد') && (
                <ul className="text-sm text-red-300 mt-2 pr-4 space-y-1">
                  <li>• اسپیکر بلوتوث روشن باشد</li>
                  <li>• اسپیکر در حالت Pairing/Discovery باشد</li>
                  <li>• اسپیکر به دستگاه دیگری متصل نباشد</li>
                  <li>• فاصله شما از اسپیکر کم باشد</li>
                </ul>
              )}
              
              {error.includes('امنیتی') && (
                <ul className="text-sm text-red-300 mt-2 pr-4 space-y-1">
                  <li>• از HTTPS استفاده کنید (نه HTTP)</li>
                  <li>• در Chrome: chrome://flags/#enable-experimental-web-platform-features را فعال کنید</li>
                  <li>• در تنظیمات سایت، مجوز Bluetooth را Allow کنید</li>
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {/* وضعیت پشتیبانی مرورگر */}
      {!isBluetoothSupported && !error && (
        <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
          <div className="flex items-center space-x-2 space-x-reverse">
            <AlertCircle className="w-5 h-5 text-yellow-400" />
            <div>
              <p className="text-yellow-400 font-medium">توجه: نیاز به مرورگر خاص</p>
              <p className="text-sm text-yellow-300 mt-1">
                این قابلیت فقط در مرورگرهای زیر کار می‌کند:
              </p>
              <ul className="text-sm text-yellow-300 mt-2 pr-4 space-y-1">
                <li>• Google Chrome (نسخه 56 به بالا)</li>
                <li>• Microsoft Edge (نسخه 79 به بالا)</li>
                <li>• Opera (نسخه 43 به بالا)</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* راهنمای اتصال */}
      {isBluetoothSupported && !isConnected && !isScanning && !error && (
        <div className="text-sm text-gray-400 space-y-2">
          <div className="flex items-center space-x-2 space-x-reverse">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <p className="font-medium">راهنمای اتصال:</p>
          </div>
          <ul className="list-disc pr-6 space-y-1">
            <li>اسپیکر بلوتوث خود را روشن کنید</li>
            <li>مطمئن شوید اسپیکر در حالت Pairing است (معمولا چراغ چشمک‌زن)</li>
            <li>اسپیکر را از سایر دستگاه‌ها قطع کنید</li>
            <li>دکمه "جستجوی بلوتوث" را بزنید</li>
            <li>اسپیکر خود را از لیست انتخاب کنید</li>
          </ul>
        </div>
      )}
    </div>
  )
}