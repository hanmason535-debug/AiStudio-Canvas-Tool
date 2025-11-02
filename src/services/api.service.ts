
import { Injectable } from '@angular/core';
import { EditOp, ImageFile } from '../models/app.models';

@Injectable({ providedIn: 'root' })
export class ApiService {

  private mockDelay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async uploadImage(file: File): Promise<Partial<ImageFile>> {
    await this.mockDelay(1500);

    if (file.size > 100 * 1024 * 1024) {
      throw new Error('File too large');
    }
    const validTypes = ['image/tiff', 'image/png', 'image/jpeg'];
    if (!validTypes.includes(file.type)) {
      throw new Error('Invalid file type');
    }

    // Simulate reading image data
    const id = `img_${Date.now()}`;
    const url = URL.createObjectURL(file);
    return {
      id,
      name: file.name,
      file,
      url,
      width_px: 2400,
      height_px: 3000,
      dpi: 300,
      color_space: 'sRGB',
      edits: []
    };
  }
  
  async editImage(id: string, ops: EditOp[]): Promise<Partial<ImageFile>> {
    console.log(`Simulating edit for image ${id} with ops:`, ops);
    await this.mockDelay(2000);
    
    // Simulate getting a new image URL after edit
    const newId = `img_edit_${Date.now()}`;
    // Use picsum to show a visual change (grayscale)
    const newUrl = `https://picsum.photos/id/${Math.floor(Math.random()*200)}/800/1000?grayscale`;

    return {
        id: newId,
        url: newUrl,
    }
  }

  async exportImage(id: string, format: 'tiff' | 'jpeg' | 'png'): Promise<{ url: string }> {
    await this.mockDelay(3000);
    console.log(`Exporting image ${id} as ${format}`);
    // In a real app, this would be a signed URL to a generated file.
    return { url: 'https://picsum.photos/2400/3000' };
  }
}
