
import { Injectable, inject } from '@angular/core';
import { GoogleGenAI, GenerateContentResponse } from '@google/genai';
import { AppStateService } from './app-state.service';
import { ApiService } from './api.service';
import { EditOp, ImageFile } from '../models/app.models';

@Injectable({ providedIn: 'root' })
export class AiService {
  private appState = inject(AppStateService);
  private apiService = inject(ApiService);
  private ai: GoogleGenAI;

  constructor() {
    // IMPORTANT: In a real application, the API key must be secured
    // and not exposed in client-side code. This is a placeholder.
    // The Applet environment provides process.env.API_KEY.
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.warn("API_KEY environment variable not found. AI Service will be disabled.");
      // A stub implementation could be used here.
      this.ai = null!;
    } else {
       this.ai = new GoogleGenAI({ apiKey: apiKey });
    }
  }

  async processPrompt(prompt: string) {
    if (!this.ai) {
        this.appState.addChatMessage({ role: 'model', text: "AI Service is not configured. Could not process your request." });
        return;
    }

    const currentImage = this.appState.currentImage();
    if (!currentImage) {
      this.appState.addChatMessage({ role: 'model', text: "Please upload an image before sending a message." });
      return;
    }

    this.appState.addChatMessage({ role: 'user', text: prompt });
    this.appState.startProcessing();

    try {
      // In a real app, this would use more complex function calling.
      // Here, we simulate by interpreting the prompt on the client side.
      const { ops, summary } = this.interpretPrompt(prompt);
      
      if (ops.length > 0) {
        const newImageState = await this.apiService.editImage(currentImage.id, ops);
        this.appState.currentImage.set({
            ...currentImage,
            ...newImageState,
            edits: [...currentImage.edits, ...ops]
        });
        this.appState.addChatMessage({ role: 'model', text: summary });
      } else {
         // Fallback to a generative model call if no specific tool is matched
         const response: GenerateContentResponse = await this.ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `User wants to edit a print image. Their request is: "${prompt}". Respond in a helpful, conversational way. If you don't understand, ask for clarification. Don't offer to perform actions you can't do.`
        });
        this.appState.addChatMessage({ role: 'model', text: response.text });
      }
    } catch (error) {
      console.error('Error processing AI prompt:', error);
      this.appState.addChatMessage({ role: 'model', text: 'Sorry, I encountered an error. Please try again.' });
    } finally {
      this.appState.stopProcessing();
    }
  }

  private interpretPrompt(prompt: string): { ops: EditOp[], summary: string } {
    const lowerPrompt = prompt.toLowerCase();
    const ops: EditOp[] = [];
    const summaries: string[] = [];

    // Simple keyword-based interpretation
    const bleedMatch = lowerPrompt.match(/(\d+)\s*mm bleed/);
    if (bleedMatch) {
        const mm = parseInt(bleedMatch[1], 10);
        ops.push({ type: 'bleed', mm });
        summaries.push(`Added a ${mm}mm bleed.`);
    }

    if (lowerPrompt.includes('remove background') || lowerPrompt.includes('white background')) {
        ops.push({ type: 'bgRemove' });
        summaries.push('Removed the background.');
    }
    
    if (lowerPrompt.includes('center')) {
        summaries.push('Centered the main subject (simulated).');
    }

    if (lowerPrompt.includes('cmyk')) {
        ops.push({ type: 'previewCmyk' });
        summaries.push('Switched to a CMYK preview. Note that this is a simulation for your screen.');
    }
    
    if (ops.length === 0) {
        return { ops: [], summary: '' };
    }

    return { ops, summary: summaries.join(' ') };
  }
}
