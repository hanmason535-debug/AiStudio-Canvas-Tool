
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { AppStateService } from '../../services/app-state.service';
import { SupportedLanguage } from '../../models/app.models';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  authService = inject(AuthService);
  appState = inject(AppStateService);
  translationService = inject(TranslationService);

  showLangMenu = signal(false);
  showAccountMenu = signal(false);

  languages: { code: SupportedLanguage; name: string }[] = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Español' },
    { code: 'hi', name: 'हिन्दी' },
    { code: 'gu', name: 'ગુજરાતી' },
    { code: 'mr', name: 'मराठी' },
  ];

  currentUser = this.authService.currentUser;

  selectLanguage(lang: SupportedLanguage) {
    this.appState.setLanguage(lang);
    this.showLangMenu.set(false);
  }

  logout() {
    this.authService.logout();
    this.showAccountMenu.set(false);
  }
}
