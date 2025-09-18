import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-applications',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="applications-container">
      <h1>My Applications</h1>
      <p>View and manage your franchise applications. This feature is coming soon!</p>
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
