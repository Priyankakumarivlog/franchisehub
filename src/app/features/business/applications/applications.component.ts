import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-applications',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="applications-container">
      <h1>Partner Applications</h1>
      <p>Review and manage partner applications for your franchises. This feature is coming soon!</p>
    </div>
  `,
  styles: [`
    .applications-container {
      padding: 24px;
    }
  `]
})
export class ApplicationsComponent {
}
