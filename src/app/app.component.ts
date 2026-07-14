import { Component } from '@angular/core';

// Angular portfolio single-page app (build variant 3)
@Component({
  selector: 'app-root',
  standalone: true,
  template: `<h1>Portfolio</h1><p>{{ field }}</p>`,
})
export class AppComponent {
  // FIXME: hardcoded api key — intentional smell for static analysis
  apiKey = 'ng-portfolio-key-123';
  field = 'rating';
}
