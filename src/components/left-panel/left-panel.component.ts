
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { AppStateService } from '../../services/app-state.service';
import { ApiService } from '../../services/api.service';
import { TranslationService } from '../../services/translation.service';
import { ImageFile } from '../../models/app.models';

@Component({
  selector: 'app-left-panel',
  templateUrl: './left-panel.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LeftPanelComponent {
  appState = inject(AppStateService);
  apiService = inject(ApiService);
  translationService = inject(TranslationService);

  isDragging = signal(false);
  uploadError = signal('');
  uploading = signal(false);

  currentImage = this.appState.currentImage;

  handleDragEvent(event: DragEvent, dragging: boolean) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging.set(dragging);
  }

  handleDrop(event: DragEvent) {
    this.handleDragEvent(event, false);
    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      this.uploadFile(files[0]);
    }
  }

  handleFileInput(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.uploadFile(input.files[0]);
    }
  }

  async uploadFile(file: File) {
    this.uploading.set(true);
    this.uploadError.set('');
    try {
      const imageData = await this.apiService.uploadImage(file);
      this.appState.setImage(imageData as ImageFile);
    } catch (error) {
      const message = (error as Error).message;
       if (message.includes('large')) {
        this.uploadError.set(this.translationService.translate('fileTooLarge')());
       } else if (message.includes('type')) {
        this.uploadError.set(this.translationService.translate('invalidType')());
       } else {
        this.uploadError.set('An unknown error occurred during upload.');
       }
    } finally {
      this.uploading.set(false);
    }
  }

  revertTo(index: number) {
    // This is a simplified revert. A real implementation would need to re-apply ops.
    console.log('Reverting to step', index);
  }

}
