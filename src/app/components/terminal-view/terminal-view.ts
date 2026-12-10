import { Component, inject, signal, ViewChild, ElementRef, AfterViewChecked, OnInit } from '@angular/core';
import { PortfolioService } from '../../services/portfolio.service';

interface TermLine {
  text: string;
  type: 'cmd' | 'ok' | 'err' | '';
}

@Component({
  selector: 'app-terminal-view',
  standalone: true,
  imports: [],
  templateUrl: './terminal-view.html',
  styleUrl: './terminal-view.css'
})
export class TerminalView implements OnInit, AfterViewChecked {
  private readonly portfolioService = inject(PortfolioService);

  @ViewChild('terminalOutput') private terminalOutputEl!: ElementRef<HTMLDivElement>;
  @ViewChild('terminalInput') private terminalInputEl!: ElementRef<HTMLInputElement>;

  public readonly lines = signal<TermLine[]>([]);
  public readonly inputValue = signal<string>('');
  public readonly isReadOnly = signal<boolean>(false);
  public readonly suggestionsDisabled = signal<boolean>(false);

  private readonly commandMap: Record<string, 'education' | 'experience' | 'achievements' | 'projects'> = {
    'show education': 'education', 'education': 'education',
    'show experience': 'experience', 'experience': 'experience',
    'show achievements': 'achievements', 'achievements': 'achievements',
    'show projects': 'projects', 'projects': 'projects'
  };

  ngOnInit() {
    this.appendLine("type a command, e.g. 'show education' — or pick one from the side panel", '');
  }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  private scrollToBottom() {
    if (this.terminalOutputEl) {
      const el = this.terminalOutputEl.nativeElement;
      el.scrollTop = el.scrollHeight;
    }
  }

  public appendLine(text: string, type: 'cmd' | 'ok' | 'err' | '') {
    this.lines.update(curr => [...curr, { text, type }]);
  }

  public onInputKeydown(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      this.runCommand(this.inputValue());
    }
  }

  public onInputChange(event: Event) {
    this.inputValue.set((event.target as HTMLInputElement).value);
  }

  public runCommand(rawCmd: string) {
    const cmd = rawCmd.trim();
    if (!cmd) return;
    this.appendLine(cmd, 'cmd');
    const key = this.commandMap[cmd.toLowerCase()];
    if (key) {
      this.appendLine(`→ opening ${this.portfolioService.filenames[key]} ...`, 'ok');
      this.portfolioService.openModal(key);
    } else {
      this.appendLine(`command not found: ${cmd}`, 'err');
      this.appendLine('try: show education | show experience | show achievements | show projects', '');
    }
    this.inputValue.set('');
  }

  public onSuggestClick(cmdText: string) {
    if (this.isReadOnly()) return;
    this.typeIntoTerminal(cmdText);
  }

  private typeIntoTerminal(text: string) {
    this.suggestionsDisabled.set(true);
    this.inputValue.set('');
    this.isReadOnly.set(true);
    setTimeout(() => {
      if (this.terminalInputEl) {
        this.terminalInputEl.nativeElement.focus();
      }
    }, 0);

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      this.inputValue.set(text);
      setTimeout(() => {
        this.isReadOnly.set(false);
        this.runCommand(this.inputValue());
        this.suggestionsDisabled.set(false);
      }, 150);
      return;
    }

    let i = 0;
    const interval = setInterval(() => {
      this.inputValue.update(curr => curr + text[i]);
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        setTimeout(() => {
          this.isReadOnly.set(false);
          this.runCommand(this.inputValue());
          this.suggestionsDisabled.set(false);
        }, 350);
      }
    }, 55);
  }
}
