# MERN Testing Project
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/acc4eb24-1ea8-43ab-b9e8-cbb724ec8d97" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/e171bea4-9f9e-4b43-b6d6-78f36d71a99a" />

This project demonstrates comprehensive testing across the MERN stack (MongoDB, Express.js, React, Node.js), including unit tests, integration tests, end-to-end tests, debugging techniques, and test coverage reporting.

## Features

- **Backend**: Express.js server with MongoDB integration
- **Frontend**: React application with product management
- **Testing**: Jest, React Testing Library, Supertest, Cypress
- **Database**: MongoDB with seeded sample data
- **Coverage**: 70%+ test coverage across the stack

## Project Structure

```
mern-testing/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── tests/          # Client-side tests
│   │   └── setupTests.js   # Test configuration
│   └── cypress/            # E2E tests
├── server/                 # Express backend
│   ├── src/
│   │   ├── controllers/    # Business logic
│   │   ├── models/         # MongoDB models
│   │   ├── routes/         # API routes
│   │   ├── utils/          # Utility functions
│   │   └── seed.js         # Database seeding script
│   └── tests/              # Server-side tests
├── jest.config.js          # Root Jest configuration
└── README.md
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/Zachariah72/mern-bug-tracker.git
cd mern-testing
```

2. Install dependencies:
```bash
# Root dependencies
npm install

# Server dependencies
cd server && npm install

# Client dependencies
cd ../client && npm install
```

## Database Setup

1. Ensure MongoDB is running locally or update the connection string in `server/src/app.js`

2. Seed the database with sample data:
```bash
cd server
npm run seed
```

This will populate the database with 5 sample products.

## Running the Application

1. Start the backend server:
```bash
cd server
npm start
```
Server runs on http://localhost:5000

2. Start the frontend:
```bash
cd client
npm start
```
Frontend runs on http://localhost:3000

## Testing

### Unit Tests
- Server: `cd server && npm test`
- Client: `cd client && npm test`

### Integration Tests
- Server API tests: `cd server && npm test`

### End-to-End Tests
- Cypress: `cd client && npm run cypress:run`

### Coverage Reports
- Server: `cd server && npm run test:coverage`
- Client: `cd client && npm run test:coverage`

## Testing Strategy

### Tools Used
- **Jest**: Fast, feature-rich testing framework
- **React Testing Library**: User-centric component testing
- **Supertest**: HTTP endpoint testing
- **Cypress**: Reliable E2E testing
- **MongoDB Memory Server**: In-memory database for tests

### Test Coverage
- Unit tests for utility functions and components
- Integration tests for API endpoints
- E2E tests for complete user workflows
- 70%+ coverage requirement met

## Debugging Features

- Console logs in key functions for tracing
- Error boundaries in React components
- Try/catch blocks in async operations
- Node.js inspector support for server debugging

## API Endpoints

- `GET /api/products` - Get all products
- `POST /api/products` - Create a new product

## Sample Data

The seeded database includes:
- Laptop ($1200)
- Phone ($800)
- Tablet ($500)
- Headphones ($150)
- Keyboard ($100)

## Scripts

### Root
- `npm test` - Run all tests
- `npm run test:coverage` - Generate coverage reports

### Server
- `npm start` - Start the server
- `npm test` - Run server tests
- `npm run test:coverage` - Server coverage
- `npm run seed` - Seed database

### Client
- `npm start` - Start React app
- `npm test` - Run client tests
- `npm run test:coverage` - Client coverage
- `npm run cypress:run` - Run E2E tests

## Technologies Used

- **Frontend**: React, React Testing Library, Cypress
- **Backend**: Node.js, Express.js, Supertest
- **Database**: MongoDB, Mongoose
- **Testing**: Jest, MongoDB Memory Server
- **Development**: Git, npm

## Submission

Push your code to your GitHub repository: https://github.com/Zachariah72/mern-bug-tracker

## Evaluation Criteria

### ✅ Comprehensive Unit and Integration Tests
- Unit tests for server utilities and React components
- Integration tests for API endpoints and component interactions
- E2E tests for complete user workflows

### ✅ Proper Test Coverage and Documentation
- 70%+ test coverage across the MERN stack
- Detailed test documentation and setup instructions
- Coverage reports generated with Jest

### ✅ Effective Use of Debugging Techniques
- Console logs in key functions for execution tracing
- Try/catch blocks for error handling
- Node.js inspector support for server debugging
- Chrome DevTools breakpoints for client debugging

### ✅ Well-Structured and Maintainable Code
- Modular architecture with separate concerns
- Consistent coding patterns and naming conventions
- Proper separation of client and server code

### ✅ Clear and Concise Error Handling Implementation
- Async error handling in API routes
- Graceful error responses with appropriate status codes
- Error boundaries in React components

## Contributing

1. Fork the repository
2. Create a feature branch
3. Add tests for new features
4. Ensure all tests pass
5. Submit a pull request

## License

This project is for educational purposes as part of a MERN stack testing assignment.
