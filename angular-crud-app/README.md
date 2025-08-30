# Angular CRUD Application

A simple Angular 17 CRUD application with comprehensive test coverage using Karma and Jasmine.

## Quick Start

### Install Dependencies
```bash
npm install
```

### Start Development Server
```bash
npm start
```
Open http://localhost:4200 in your browser.

### Run Tests
```bash
npm test
```

## Features

✅ **Create** - Add new users  
✅ **Read** - Display all users in table  
✅ **Update** - Edit existing users  
✅ **Delete** - Remove users with confirmation  
✅ **Testing** - Comprehensive unit tests  
✅ **Responsive** - Mobile-friendly design  

## Project Structure

- `src/app/models/user.ts` - User interface
- `src/app/services/user.service.ts` - CRUD operations
- `src/app/components/user-list/` - Main component
- `src/app/components/user-list/user-list.component.spec.ts` - Component tests
- `src/app/services/user.service.spec.ts` - Service tests

## Testing

The application includes:
- Unit tests for all components and services
- Integration tests for user interactions
- Karma test runner with Jasmine framework

Run tests with coverage:
```bash
ng test --code-coverage
```

## Documentation

See `CRUD_DOCUMENTATION.md` for detailed documentation.
