import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-franchises',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="franchises-container">
      <h1>My Franchises</h1>
      <p>Manage your franchise listings and opportunities. This feature is coming soon!</p>
    </div>
  `,
  styles: [`
    .franchises-container {
      padding: 24px;
    }
  `]
})
export class FranchisesComponent {
}
