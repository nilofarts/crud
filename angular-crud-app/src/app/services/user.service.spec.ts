import { TestBed } from '@angular/core/testing';
import { UserService } from './user.service';
import { User } from '../models/user';

describe('UserService', () => {
  let service: UserService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return initial users', (done) => {
    service.getUsers().subscribe(users => {
      expect(users.length).toBe(2);
      expect(users[0].name).toBe('John Doe');
      expect(users[1].name).toBe('Jane Smith');
      done();
    });
  });

  it('should add a new user', (done) => {
    const newUser: User = {
      name: 'Test User',
      email: 'test@example.com',
      phone: '555-1234',
      isActive: true
    };

    service.getUsers().subscribe(users => {
      if (users.length === 3) {
        const addedUser = users.find(u => u.name === 'Test User');
        expect(addedUser).toBeTruthy();
        expect(addedUser?.email).toBe('test@example.com');
        done();
      }
    });

    service.addUser(newUser);
  });

  it('should update an existing user', (done) => {
    const updatedUser: User = {
      id: 1,
      name: 'Updated John',
      email: 'updated@example.com',
      phone: '999-9999',
      isActive: false
    };

    service.getUsers().subscribe(users => {
      const user = users.find(u => u.id === 1);
      if (user && user.name === 'Updated John') {
        expect(user.email).toBe('updated@example.com');
        expect(user.isActive).toBe(false);
        done();
      }
    });

    service.updateUser(updatedUser);
  });

  it('should delete a user', (done) => {
    service.getUsers().subscribe(users => {
      if (users.length === 1) {
        expect(users.find(u => u.id === 2)).toBeUndefined();
        done();
      }
    });

    service.deleteUser(2);
  });

  it('should get user by id', () => {
    const user = service.getUserById(1);
    expect(user).toBeTruthy();
    expect(user?.name).toBe('John Doe');
  });

  it('should return undefined for non-existent user', () => {
    const user = service.getUserById(999);
    expect(user).toBeUndefined();
  });
});
