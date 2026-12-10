import { Component, inject } from '@angular/core';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-button-view',
  standalone: true,
  imports: [],
  templateUrl: './button-view.html',
  styleUrl: './button-view.css'
})
export class ButtonView {
  private readonly portfolioService = inject(PortfolioService);

  public openCategory(category: 'education' | 'experience' | 'achievements' | 'projects') {
    this.portfolioService.openModal(category);
  }
}
