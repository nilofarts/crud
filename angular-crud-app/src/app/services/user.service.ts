import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private users: User[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '123-456-7890', isActive: true },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '098-765-4321', isActive: false }
  ];
  
  private usersSubject = new BehaviorSubject<User[]>(this.users);

  getUsers(): Observable<User[]> {
    return this.usersSubject.asObservable();
  }

  addUser(user: User): void {
    const newId = Math.max(...this.users.map(u => u.id || 0)) + 1;
    const newUser = { ...user, id: newId };
    this.users.push(newUser);
    this.usersSubject.next([...this.users]);
  }

  updateUser(updatedUser: User): void {
    const index = this.users.findIndex(user => user.id === updatedUser.id);
    if (index !== -1) {
      this.users[index] = { ...updatedUser };
      this.usersSubject.next([...this.users]);
    }
  }

  deleteUser(id: number): void {
    this.users = this.users.filter(user => user.id !== id);
    this.usersSubject.next([...this.users]);
  }

  getUserById(id: number): User | undefined {
    return this.users.find(user => user.id === id);
  }
}
