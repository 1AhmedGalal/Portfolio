import { Component } from '@angular/core';
import { MainPage } from './components/main-page/main-page';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MainPage],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
