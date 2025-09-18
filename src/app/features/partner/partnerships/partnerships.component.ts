import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-partnerships',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="partnerships-container">
      <h1>My Partnerships</h1>
      <p>Manage your active franchise partnerships. This feature is coming soon!</p>
    </div>
  `,
  styles: [`
    .partnerships-container {
      padding: 24px;
    }
  `]
})
export class PartnershipsComponent {
}
