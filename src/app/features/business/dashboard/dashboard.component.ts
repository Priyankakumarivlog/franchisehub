import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard-container">
      <h1>Business Dashboard</h1>
      <p>Welcome to your business dashboard. This feature is coming soon!</p>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 24px;
    }
  `]
})
export class DashboardComponent {
}
