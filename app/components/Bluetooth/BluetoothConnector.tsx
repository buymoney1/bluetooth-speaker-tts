'use client'

import { useState } from 'react'
import { Bluetooth, Search, XCircle, CheckCircle } from 'lucide-react'

interface BluetoothConnectorProps {
  onConnectionChange: (connected: boolean, deviceName?: string) => void
}

export default function BluetoothConnector({ onConnectionChange }: BluetoothConnectorProps) {
  const [isScanning, setIsScanning] = useState(false)
  const [isConnected, setIsConnected] = useState(false)
  const [deviceName, setDeviceName] = useState('')
  const [error, setError] = useState('')

  const scanForDevices = async () => {
    if (!navigator.bluetooth) {
      setError('مرورگر شما از Web Bluetooth API پشتیبانی نمی‌کند. لطفا از Chrome یا Edge استفاده کنید.')
      return
    }

    setIsScanning(true)
    setError('')

    try {
      console.log('درخواست دستگاه بلوتوث...')
      
      const device = await navigator.bluetooth.requestDevice({
        acceptAllDevices: true,
        optionalServices: ['0000110e-0000-1000-8000-00805f9b34fb'] // A2DP سرویس صوتی
      })

      console.log('دستگاه انتخاب شد:', device.name)
      setDeviceName(device.name || 'دستگاه ناشناخته')

      // اتصال به دستگاه
      console.log('در حال اتصال...')
      const server = await device.gatt?.connect()
      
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
    } catch (err: any) {
      console.error('خطا:', err)
      setError(err.message || 'خطا در اتصال به دستگاه')
      setIsScanning(false)
      
      if (err.name === 'NotFoundError') {
        setError('دستگاه بلوتوثی یافت نشد. لطفا مطمئن شوید اسپیکر روشن و قابل کشف است.')
      } else if (err.name === 'SecurityError') {
        setError('خطای امنیتی. لطفا از HTTPS استفاده کنید یا تنظیمات مرورگر را بررسی کنید.')
      }
    }
  }

  const disconnectDevice = () => {
    setIsConnected(false)
    setDeviceName('')
    onConnectionChange(false)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row gap-4">
        <button
          onClick={scanForDevices}
          disabled={isScanning || isConnected}
          className={`flex-1 py-3 rounded-xl font-bold transition-all flex items-center justify-center space-x-2 space-x-reverse ${isScanning || isConnected ? 'bg-gray-700 cursor-not-allowed' : 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600'}`}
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
          <div className="flex items-center space-x-2 space-x-reverse text-red-400">
            <XCircle className="w-5 h-5" />
            <p>{error}</p>
          </div>
        </div>
      )}

      {/* راهنمای اتصال */}
      {!isConnected && !isScanning && (
        <div className="text-sm text-gray-400 space-y-2">
          <p>✅ مطمئن شوید اسپیکر بلوتوث:</p>
          <ul className="list-disc pr-6 space-y-1">
            <li>روشن باشد</li>
            <li>در حالت Pairing/Discovery باشد</li>
            <li>به اینترنت دستگاه متصل باشد</li>
          </ul>
          <p className="pt-2 text-yellow-400">
            ⚠️ این قابلیت فقط در مرورگرهای Chrome و Edge (نسخه 89+) کار می‌کند
          </p>
        </div>
      )}
    </div>
  )
}