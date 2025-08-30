import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { UserListComponent } from './user-list.component';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user';

describe('UserListComponent', () => {
  let component: UserListComponent;
  let fixture: ComponentFixture<UserListComponent>;
  let userService: jasmine.SpyObj<UserService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('UserService', ['getUsers', 'addUser', 'updateUser', 'deleteUser']);
    
    await TestBed.configureTestingModule({
      imports: [UserListComponent, FormsModule],
      providers: [
        { provide: UserService, useValue: spy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(UserListComponent);
    component = fixture.componentInstance;
    userService = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load users on init', () => {
    const mockUsers: User[] = [
      { id: 1, name: 'John Doe', email: 'john@example.com', phone: '123-456-7890', isActive: true }
    ];
    
    userService.getUsers.and.returnValue({
      subscribe: (fn: any) => fn(mockUsers)
    } as any);

    component.ngOnInit();
    
    expect(userService.getUsers).toHaveBeenCalled();
    expect(component.users).toEqual(mockUsers);
  });

  it('should add new user when form is submitted', () => {
    const newUser: User = {
      name: 'Test User',
      email: 'test@example.com',
      phone: '555-1234',
      isActive: true
    };

    component.currentUser = newUser;
    component.onSubmit();

    expect(userService.addUser).toHaveBeenCalledWith(newUser);
  });

  it('should update user when editing', () => {
    const existingUser: User = {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      phone: '123-456-7890',
      isActive: true
    };

    component.editingUser = existingUser;
    component.currentUser = { ...existingUser, name: 'Updated Name' };
    
    component.onSubmit();

    expect(userService.updateUser).toHaveBeenCalledWith({
      ...component.currentUser,
      id: existingUser.id
    });
  });

  it('should delete user when delete button is clicked', () => {
    const userId = 1;
    
    spyOn(window, 'confirm').and.returnValue(true);
    component.deleteUser(userId);

    expect(userService.deleteUser).toHaveBeenCalledWith(userId);
  });

  it('should not delete user when cancel is clicked', () => {
    const userId = 1;
    
    spyOn(window, 'confirm').and.returnValue(false);
    component.deleteUser(userId);

    expect(userService.deleteUser).not.toHaveBeenCalled();
  });

  it('should set editing user when edit button is clicked', () => {
    const user: User = {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      phone: '123-456-7890',
      isActive: true
    };

    component.editUser(user);

    expect(component.editingUser).toEqual(user);
    expect(component.currentUser).toEqual(user);
  });

  it('should reset form when cancel edit is clicked', () => {
    component.editingUser = { id: 1, name: 'Test', email: 'test@test.com', phone: '123', isActive: true };
    component.currentUser = { name: 'Test', email: 'test@test.com', phone: '123', isActive: true };

    component.cancelEdit();

    expect(component.editingUser).toBeNull();
    expect(component.currentUser).toEqual({ name: '', email: '', phone: '', isActive: true });
  });
});
