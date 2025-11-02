
import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { AppStateService } from '../../services/app-state.service';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-canvas-view',
  templateUrl: './canvas-view.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CanvasViewComponent implements AfterViewInit {
  appState = inject(AppStateService);
  translationService = inject(TranslationService);

  canvasEl = viewChild<ElementRef<HTMLCanvasElement>>('canvas');
  private ctx: CanvasRenderingContext2D | null = null;
  private image = new Image();

  zoomLevel = signal(100); // in percent
  
  currentImage = this.appState.currentImage;
  imageUrl = computed(() => this.currentImage()?.url);

  constructor() {
    effect(() => {
        const url = this.imageUrl();
        if (url && this.ctx) {
            this.image.onload = () => {
                this.drawImage();
            };
            this.image.src = url;
        } else if (!url && this.ctx) {
            this.clearCanvas();
        }
    });
  }

  ngAfterViewInit() {
    const canvas = this.canvasEl()?.nativeElement;
    if(canvas) {
        this.ctx = canvas.getContext('2d');
        const url = this.imageUrl();
        if(url) {
            this.image.onload = () => this.drawImage();
            this.image.src = url;
        }
    }
  }

  private drawImage() {
    if (!this.ctx || !this.image.src) return;
    const canvas = this.ctx.canvas;
    canvas.width = this.image.width;
    canvas.height = this.image.height;
    this.ctx.clearRect(0, 0, canvas.width, canvas.height);
    this.ctx.drawImage(this.image, 0, 0);
  }

  private clearCanvas() {
    if(!this.ctx) return;
    const canvas = this.ctx.canvas;
    this.ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  zoomIn() {
    this.zoomLevel.update(z => Math.min(z + 25, 400));
  }

  zoomOut() {
    this.zoomLevel.update(z => Math.max(z - 25, 25));
  }
}
