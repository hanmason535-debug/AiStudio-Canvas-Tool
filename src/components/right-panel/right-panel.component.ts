
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AppStateService } from '../../services/app-state.service';
import { AiService } from '../../services/ai.service';
import { TranslationService } from '../../services/translation.service';

type ActiveTab = 'ai' | 'adjust' | 'layout' | 'text';

@Component({
  selector: 'app-right-panel',
  templateUrl: './right-panel.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule],
})
export class RightPanelComponent {
  appState = inject(AppStateService);
  aiService = inject(AiService);
  translationService = inject(TranslationService);

  activeTab = signal<ActiveTab>('ai');
  chatInput = signal('');

  chatHistory = this.appState.chatHistory;
  isProcessing = this.appState.isProcessing;

  selectTab(tab: ActiveTab) {
    this.activeTab.set(tab);
  }

  sendChatMessage() {
    const prompt = this.chatInput().trim();
    if (prompt) {
      this.aiService.processPrompt(prompt);
      this.chatInput.set('');
    }
  }

  startDictation() {
    // Placeholder for speech-to-text functionality
    console.log('Dictation started...');
    this.chatInput.set('Add 3 mm bleed and convert to CMYK preview');
  }
}
