
import { Injectable, signal, WritableSignal } from '@angular/core';
import { ImageFile, SupportedLanguage, ChatMessage } from '../models/app.models';

@Injectable({ providedIn: 'root' })
export class AppStateService {
  currentLanguage: WritableSignal<SupportedLanguage> = signal<SupportedLanguage>('en');
  currentImage: WritableSignal<ImageFile | null> = signal<ImageFile | null>(null);
  chatHistory: WritableSignal<ChatMessage[]> = signal<ChatMessage[]>([]);
  isProcessing: WritableSignal<boolean> = signal(false);

  setLanguage(lang: SupportedLanguage) {
    this.currentLanguage.set(lang);
  }

  setImage(imageFile: ImageFile | null) {
    this.currentImage.set(imageFile);
    if(imageFile) {
        this.chatHistory.set([{role: 'model', text: `Image "${imageFile.name}" loaded. How can I help you prepare it for printing?`}]);
    } else {
        this.chatHistory.set([]);
    }
  }

  addChatMessage(message: ChatMessage) {
    this.chatHistory.update(history => [...history, message]);
  }
  
  startProcessing() {
    this.isProcessing.set(true);
  }

  stopProcessing() {
    this.isProcessing.set(false);
  }
}
