export interface BluetoothDevice {
    id: string;
    name: string;
    connected: boolean;
  }
  
  export class BluetoothService {
    private device: BluetoothDevice | null = null;
    private server: any = null; // از any استفاده می‌کنیم تا TypeScript ایراد نگیرد
    private service: any = null;
    private characteristic: any = null;
  
    async requestDevice(): Promise<BluetoothDevice | null> {
      try {
        if (!navigator.bluetooth) {
          throw new Error('مرورگر شما از Web Bluetooth API پشتیبانی نمی‌کند');
        }
  
        // استفاده از any برای navigator.bluetooth
        const nav = navigator as any;
        
        const device = await nav.bluetooth.requestDevice({
          acceptAllDevices: true,
          optionalServices: ['0000110e-0000-1000-8000-00805f9b34fb'] // A2DP Source
        });
  
        this.device = {
          id: device.id,
          name: device.name || 'دستگاه ناشناخته',
          connected: false
        };
  
        return this.device;
      } catch (error) {
        console.error('خطا در اتصال به بلوتوث:', error);
        throw error;
      }
    }
  
    async connect(): Promise<void> {
      if (!this.device) {
        throw new Error('دستگاهی انتخاب نشده است');
      }
  
      try {
        const nav = navigator as any;
        
        const device = await nav.bluetooth.requestDevice({
          acceptAllDevices: true,
          optionalServices: ['0000110e-0000-1000-8000-00805f9b34fb']
        });
  
        this.server = await device.gatt?.connect();
        
        if (this.server) {
          this.device.connected = true;
          console.log('اتصال موفقیت‌آمیز بود');
        }
      } catch (error) {
        console.error('خطا در اتصال:', error);
        throw error;
      }
    }
  
    async disconnect(): Promise<void> {
      if (this.server) {
        this.server.disconnect();
        this.server = null;
        this.service = null;
        this.characteristic = null;
        
        if (this.device) {
          this.device.connected = false;
        }
      }
    }
  
    getCurrentDevice(): BluetoothDevice | null {
      return this.device;
    }
  
    isConnected(): boolean {
      return this.device?.connected || false;
    }
  
    // متد برای ارسال داده به بلوتوث (برای صوت)
    async sendAudioData(audioData: Uint8Array): Promise<void> {
      if (!this.characteristic) {
        throw new Error('اتصال بلوتوث برقرار نیست');
      }
  
      try {
        // اینجا باید کد ارسال داده به characteristic مناسب نوشته شود
        // برای صوت معمولا از سرویس A2DP استفاده می‌شود
        console.log('ارسال داده صوتی به بلوتوث:', audioData.length, 'بایت');
        
        // در اینجا باید با توجه به سرویس و characteristic دستگاه کد مناسب نوشته شود
        // این یک نمونه ساده است
        // await this.characteristic.writeValue(audioData);
      } catch (error) {
        console.error('خطا در ارسال داده صوتی:', error);
        throw error;
      }
    }
  }