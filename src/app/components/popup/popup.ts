import { Component, inject, signal, computed, HostListener } from '@angular/core';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-popup',
  standalone: true,
  imports: [],
  templateUrl: './popup.html',
  styleUrl: './popup.css'
})
export class Popup {
  protected readonly portfolioService = inject(PortfolioService);

  public readonly copied = signal<boolean>(false);

  // Computed signals mapping to service state
  public readonly isOpen = computed(() => this.portfolioService.modalOpen());
  public readonly isPending = computed(() => this.portfolioService.statusPending());
  public readonly statusLabel = computed(() => this.portfolioService.statusLabel());
  public readonly category = computed(() => this.portfolioService.selectedCategory());
  public readonly prettyMode = computed(() => this.portfolioService.prettyMode());
  public readonly data = computed(() => this.portfolioService.data);

  public readonly filename = computed(() => {
    const cat = this.category();
    return cat ? this.portfolioService.filenames[cat] : '';
  });

  public readonly highlightedJson = computed(() => {
    const cat = this.category();
    if (!cat) return '';
    return this.highlightJson(this.data()[cat]);
  });

  @HostListener('document:keydown', ['$event'])
  public handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && this.isOpen()) {
      this.closeModal();
    }
  }

  public closeModal() {
    this.portfolioService.closeModal();
  }

  public onOverlayClick(event: MouseEvent) {
    if (event.target === event.currentTarget) {
      this.closeModal();
    }
  }

  public togglePrettyMode() {
    this.portfolioService.prettyMode.update(val => !val);
  }

  public async copyToClipboard() {
    const cat = this.category();
    if (!cat) return;
    const text = JSON.stringify(this.data()[cat], null, 2);
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      // Fallback for clipboard API failures (e.g. non-HTTPS, browser restrictions)
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    this.copied.set(true);
    setTimeout(() => {
      this.copied.set(false);
    }, 1200);
  }

  private escapeHtml(str: string): string {
    return String(str).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c] as string));
  }

  private highlightJson(obj: any): string {
    const json = JSON.stringify(obj, null, 2);
    const escaped = this.escapeHtml(json);
    return escaped.replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(\.\d+)?([eE][+-]?\d+)?|[{}\[\],])/g,
      (match) => {
        if (/^[{}\[\]]$/.test(match)) return `<span class="br">${match}</span>`;
        if (match === ',') return `<span class="br">,</span>`;
        if (/^"/.test(match)) {
          if (/:$/.test(match)) return `<span class="k">${match.replace(/:$/, '')}</span>:`;
          return `<span class="s">${match}</span>`;
        }
        if (/true|false/.test(match)) return `<span class="b">${match}</span>`;
        if (match === 'null') return `<span class="b">${match}</span>`;
        return `<span class="n">${match}</span>`;
      }
    );
  }
}
