import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-browse',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="browse-container">
      <h1>Browse Franchises</h1>
      <p>Browse available franchise opportunities. This feature is coming soon!</p>
    </div>
  `,
  styles: [`
    .browse-container {
      padding: 24px;
    }
  `]
})
export class BrowseComponent {
}
