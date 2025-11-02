
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { AuthService } from './services/auth.service';
import { AuthComponent } from './components/auth/auth.component';
import { HeaderComponent } from './components/header/header.component';
import { LeftPanelComponent } from './components/left-panel/left-panel.component';
import { CanvasViewComponent } from './components/canvas-view/canvas-view.component';
import { RightPanelComponent } from './components/right-panel/right-panel.component';
import { BottomBarComponent } from './components/bottom-bar/bottom-bar.component';
import { AppStateService } from './services/app-state.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    AsyncPipe,
    AuthComponent,
    HeaderComponent,
    LeftPanelComponent,
    CanvasViewComponent,
    RightPanelComponent,
    BottomBarComponent,
  ],
})
export class AppComponent {
  authService = inject(AuthService);
  appState = inject(AppStateService);
  currentUser = this.authService.currentUser;
}
