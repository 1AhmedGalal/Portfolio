import { Component, OnInit, inject, signal } from '@angular/core';
import { PortfolioService } from '../../services/portfolio.service';
import { ButtonView } from '../button-view/button-view';
import { TerminalView } from '../terminal-view/terminal-view';
import { Popup } from '../popup/popup';

@Component({
  selector: 'app-main-page',
  standalone: true,
  imports: [ButtonView, TerminalView, Popup],
  templateUrl: './main-page.html',
  styleUrl: './main-page.css'
})
export class MainPage implements OnInit {
  protected readonly portfolioService = inject(PortfolioService);

  public readonly nameText = signal<string>('Ahmed Galal');
  public readonly roleText = signal<string>('Junior Fullstack SW Engineer');

  ngOnInit() {
    this.runScrambleAnimation();
  }

  public toggleTerminalMode() {
    const nextView = this.portfolioService.activeView() === 'button' ? 'terminal' : 'button';
    this.portfolioService.toggleView(nextView);
  }

  private runScrambleAnimation() {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const originalName = 'Ahmed Galal';
    const originalRole = 'Junior Fullstack SW Engineer';

    this.decodeText(originalName, 700, (text) => this.nameText.set(text));
    setTimeout(() => {
      this.decodeText(originalRole, 650, (text) => this.roleText.set(text));
    }, 350);
  }

  private decodeText(finalText: string, duration: number, updateFn: (text: string) => void) {
    const scrambleChars = '!<>-_\\/[]{}=+*^?#';
    const start = performance.now();

    const frame = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const revealCount = Math.floor(progress * finalText.length);
      let out = '';
      for (let i = 0; i < finalText.length; i++) {
        if (i < revealCount || finalText[i] === ' ') {
          out += finalText[i];
        } else {
          out += scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
        }
      }
      updateFn(out);
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        updateFn(finalText);
      }
    };
    requestAnimationFrame(frame);
  }
}
