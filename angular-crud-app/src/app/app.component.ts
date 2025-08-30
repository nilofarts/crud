import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserListComponent } from './components/user-list/user-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, UserListComponent],
  template: `
    <div class="app">
      <header>
        <h1>Angular CRUD Application</h1>
        <p>A simple user management system with Create, Read, Update, and Delete operations</p>
      </header>
      <main>
        <app-user-list></app-user-list>
      </main>
    </div>
  `,
  styles: [`
    .app { font-family: Arial, sans-serif; }
    header { background: #f8f9fa; padding: 20px; text-align: center; margin-bottom: 20px; }
    header h1 { color: #333; margin: 0; }
    header p { color: #666; margin: 10px 0 0 0; }
    main { padding: 0 20px; }
  `]
})
export class AppComponent {
  title = 'angular-crud-app';
}
