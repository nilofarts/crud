import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from '../../models/user';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h2>User Management</h2>
      
      <!-- Add User Form -->
      <div class="form-section">
        <h3>{{ editingUser ? 'Edit User' : 'Add New User' }}</h3>
        <form (ngSubmit)="onSubmit()" #userForm="ngForm">
          <div class="form-group">
            <label for="name">Name:</label>
            <input type="text" id="name" name="name" [(ngModel)]="currentUser.name" required>
          </div>
          
          <div class="form-group">
            <label for="email">Email:</label>
            <input type="email" id="email" name="email" [(ngModel)]="currentUser.email" required>
          </div>
          
          <div class="form-group">
            <label for="phone">Phone:</label>
            <input type="text" id="phone" name="phone" [(ngModel)]="currentUser.phone" required>
          </div>
          
          <div class="form-group">
            <label>
              <input type="checkbox" [(ngModel)]="currentUser.isActive" name="isActive">
              Active
            </label>
          </div>
          
          <button type="submit">{{ editingUser ? 'Update' : 'Add' }}</button>
          <button type="button" (click)="cancelEdit()" *ngIf="editingUser">Cancel</button>
        </form>
      </div>

      <!-- Users Table -->
      <div class="table-section">
        <h3>Users List</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let user of users">
              <td>{{ user.id }}</td>
              <td>{{ user.name }}</td>
              <td>{{ user.email }}</td>
              <td>{{ user.phone }}</td>
              <td>{{ user.isActive ? 'Active' : 'Inactive' }}</td>
              <td>
                <button (click)="editUser(user)">Edit</button>
                <button (click)="deleteUser(user.id!)">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
    .form-section, .table-section { margin-bottom: 30px; }
    .form-group { margin-bottom: 15px; }
    .form-group label { display: block; margin-bottom: 5px; }
    .form-group input { width: 100%; padding: 8px; border: 1px solid #ddd; }
    button { padding: 8px 16px; margin-right: 10px; background: #007bff; color: white; border: none; cursor: pointer; }
    button:hover { background: #0056b3; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 10px; text-align: left; border-bottom: 1px solid #ddd; }
    th { background: #f8f9fa; }
  `]
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  currentUser: User = { name: '', email: '', phone: '', isActive: true };
  editingUser: User | null = null;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe(users => {
      this.users = users;
    });
  }

  onSubmit(): void {
    if (this.editingUser) {
      this.userService.updateUser({ ...this.currentUser, id: this.editingUser.id });
    } else {
      this.userService.addUser(this.currentUser);
    }
    this.resetForm();
  }

  editUser(user: User): void {
    this.editingUser = user;
    this.currentUser = { ...user };
  }

  deleteUser(id: number): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(id);
    }
  }

  cancelEdit(): void {
    this.resetForm();
  }

  private resetForm(): void {
    this.currentUser = { name: '', email: '', phone: '', isActive: true };
    this.editingUser = null;
  }
}
