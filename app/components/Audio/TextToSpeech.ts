export class TextToSpeech {
    private speechSynthesis: SpeechSynthesis;
  
    constructor() {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        this.speechSynthesis = window.speechSynthesis;
      } else {
        throw new Error('مرورگر شما از Web Speech API پشتیبانی نمی‌کند');
      }
    }
  
    // تغییر نام متد از synthesize به speak یا اضافه کردن متد synthesize
    async synthesize(text: string, lang: 'fa-IR' | 'en-US' = 'fa-IR'): Promise<string> {
      return new Promise((resolve, reject) => {
        try {
          if (!this.speechSynthesis) {
            reject(new Error('Speech synthesis not available'));
            return;
          }
  
          this.stop(); // توقف صوت قبلی
  
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.lang = lang;
          utterance.rate = 1;
          utterance.pitch = 1;
          utterance.volume = 1;
  
          // پیدا کردن voice فارسی
          const voices = this.speechSynthesis.getVoices();
          const persianVoice = voices.find(voice => 
            voice.lang === 'fa-IR' || voice.lang.startsWith('fa-')
          );
          
          if (persianVoice && lang === 'fa-IR') {
            utterance.voice = persianVoice;
          }
  
          // در اینجا باید صدا را تولید و به فایل تبدیل کنیم
          // اما چون Web Speech API مستقیم پخش می‌کند، یک URL ساختگی برمی‌گردانیم
          // در حالت واقعی، اینجا باید از Web Audio API استفاده شود
          const audioUrl = this.createAudioUrlFromText(text);
          
          // پخش صدا
          this.speechSynthesis.speak(utterance);
          
          resolve(audioUrl);
        } catch (error) {
          reject(new Error('خطا در تولید صوت'));
        }
      });
    }
  
    // متد جایگزین برای پخش مستقیم
    speak(text: string, lang: 'fa-IR' | 'en-US' = 'fa-IR'): void {
      if (!this.speechSynthesis) return;
  
      this.stop();
  
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      
      const voices = this.speechSynthesis.getVoices();
      const persianVoice = voices.find(voice => 
        voice.lang === 'fa-IR' || voice.lang.startsWith('fa-')
      );
      
      if (persianVoice && lang === 'fa-IR') {
        utterance.voice = persianVoice;
      }
  
      this.speechSynthesis.speak(utterance);
    }
  
    // متد کمکی برای ساخت URL ساختگی
    private createAudioUrlFromText(text: string): string {
      // این یک URL ساختگی است
      // در پروژه واقعی باید از Web Audio API استفاده کنید
      return `data:audio/wav;base64,UklGRnoAAABXQVZFZm10IBIAAAABAAEAQB8AAEAfAAABAAgAZGF0YU`;
    }
  
    stop(): void {
      if (this.speechSynthesis.speaking) {
        this.speechSynthesis.cancel();
      }
    }
  
    pause(): void {
      if (this.speechSynthesis.speaking) {
        this.speechSynthesis.pause();
      }
    }
  
    resume(): void {
      if (this.speechSynthesis.paused) {
        this.speechSynthesis.resume();
      }
    }
  
    // متد برای گرفتن لیست voiceهای موجود
    getVoices(): SpeechSynthesisVoice[] {
      return this.speechSynthesis.getVoices();
    }
  
    // متد برای بررسی آماده بودن voiceها
    waitForVoices(): Promise<void> {
      return new Promise((resolve) => {
        const voices = this.speechSynthesis.getVoices();
        if (voices.length > 0) {
          resolve();
        } else {
          this.speechSynthesis.onvoiceschanged = () => {
            resolve();
          };
        }
      });
    }
  }