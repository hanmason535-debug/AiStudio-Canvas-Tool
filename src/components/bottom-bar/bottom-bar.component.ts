
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslationService } from '../../services/translation.service';
import { AppStateService } from '../../services/app-state.service';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-bottom-bar',
  templateUrl: './bottom-bar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BottomBarComponent {
  translationService = inject(TranslationService);
  appState = inject(AppStateService);
  apiService = inject(ApiService);

  isImageLoaded = this.appState.currentImage;

  reset() {
    const original = this.appState.currentImage();
    if (original) {
      // Create a new object to trigger change detection, resetting edits.
      const resetImage = { ...original, edits: [], url: original.file ? URL.createObjectURL(original.file) : original.url };
      this.appState.setImage(resetImage);
    }
  }

  toggleBeforeAfter() {
    console.log('Toggling Before/After view');
  }

  async downloadProof() {
    const image = this.appState.currentImage();
    if (!image) return;
    const result = await this.apiService.exportImage(image.id, 'png');
    window.open(result.url, '_blank');
  }

  async exportProduction() {
    const image = this.appState.currentImage();
    if (!image) return;
    const result = await this.apiService.exportImage(image.id, 'tiff');
    window.open(result.url, '_blank');
  }

  addToOrder() {
    console.log('Adding to order (placeholder)');
  }
}
