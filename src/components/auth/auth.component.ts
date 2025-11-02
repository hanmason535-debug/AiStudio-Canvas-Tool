
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule],
})
export class AuthComponent {
  authService = inject(AuthService);
  translationService = inject(TranslationService);

  isLoginView = signal(true);
  email = signal('');
  password = signal('');
  error = signal('');
  loading = signal(false);

  async handleSubmit() {
    this.loading.set(true);
    this.error.set('');
    
    if (!this.authService.isDomainAllowed(this.email())) {
      this.error.set(this.translationService.translate('invalidDomain')());
      this.loading.set(false);
      return;
    }

    try {
      if (this.isLoginView()) {
        await this.authService.login(this.email(), this.password());
      } else {
        await this.authService.register(this.email(), this.password());
      }
    } catch (err) {
      this.error.set((err as Error).message);
    } finally {
      this.loading.set(false);
    }
  }

  toggleView() {
    this.isLoginView.update(v => !v);
    this.error.set('');
  }
}
