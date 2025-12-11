export class TextToSpeech {
    private speechSynthesis: SpeechSynthesis;
  
    constructor() {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        this.speechSynthesis = window.speechSynthesis;
      } else {
        throw new Error('مرورگر شما از Web Speech API پشتیبانی نمی‌کند');
      }
    }
  
    speak(text: string, lang: 'fa-IR' | 'en-US' = 'fa-IR'): void {
      if (!this.speechSynthesis) return;
  
      this.stop(); // توقف صوت قبلی در صورت وجود
  
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
  
      // یافتن Voice فارسی
      const voices = this.speechSynthesis.getVoices();
      const persianVoice = voices.find(voice => 
        voice.lang === 'fa-IR' || voice.lang.startsWith('fa-')
      );
      if (persianVoice) {
        utterance.voice = persianVoice;
      }
  
      this.speechSynthesis.speak(utterance);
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
  }