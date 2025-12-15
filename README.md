# Task Management API

A RESTful API for managing tasks with JWT authentication, task ownership, and soft delete functionality.

## Features

- JWT-based authentication
- Task ownership and authorization
- Soft delete functionality
- Data validation with Joi
- TypeScript with strict mode
- Comprehensive test coverage
- ESLint + Prettier for code quality
- In-memory data store

## Tech Stack

- Node.js
- TypeScript
- Express.js
- JWT (jsonwebtoken)
- Joi (validation)
- Jest + Supertest (testing)
- ESLint + Prettier

## Installation

bash
# Install dependencies
npm install

### Development

bash
npm run dev


### Production

bash
npm run build
npm start


### Testing

bash
# Run all tests
npm test

## API Documentation

### Authentication

#### Login
http
POST /api/auth/login
Content-Type: application/json

{
  "username": "john",
  "password": "password123"
}

**Response:**
json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}

**Hardcoded Users:**
- Username: `john`, Password: `password123`
- Username: `jane`, Password: `password456`

### Tasks

All task endpoints require authentication via Bearer token:
http
Authorization: Bearer <your-jwt-token>


#### Get All Tasks
http
GET /api/tasks


**Response:**
json
{
  "count": 2,
  "tasks": [
    {
      "id": "uuid",
      "title": "Task 1",
      "description": "Description 1",
      "status": "pending",
      "userId": "1",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z",
      "deletedAt": null
    }
  ]
}


#### Get Single Task
http
GET /api/tasks/:id


#### Create Task
http
POST /api/tasks
Content-Type: application/json

{
  "title": "New Task",
  "description": "Task description",
  "status": "pending"
}

#### Update Task
http
PUT /api/tasks/:id
Content-Type: application/json

{
  "title": "Updated Task",
  "status": "completed"
}


#### Delete Task (Soft Delete)
http
DELETE /api/tasks/:id


## Data Validation

### Login
- `username`: 3-30 characters, required
- `password`: min 6 characters, required

### Create Task
- `title`: 1-200 characters, required
- `description`: 0-1000 characters, required
- `status`: "pending" or "completed", defaults to "pending"

### Update Task
- `title`: 1-200 characters, optional
- `description`: 0-1000 characters, optional
- `status`: "pending" or "completed", optional
- At least one field required

## Error Handling

The API returns consistent error responses:

json
{
  "error": "Error type",
  "message": "Detailed error message"
}

**Common Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (invalid/missing token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error

## Security Features

- JWT token expiration
- Password validation
- Task ownership verification
- Authorization checks on all operations
- Helmet.js security headers
- CORS enabled

## Testing

The project includes comprehensive tests covering:
- Authentication flows
- Task CRUD operations
- Authorization checks
- Data validation
- Edge cases

## Development Guidelines

### Code Style
- Use TypeScript strict mode
- Follow ESLint rules
- Use Prettier for formatting
- Write meaningful variable names
- Add JSDoc comments for complex functions

### Commit Messages
Follow conventional commits:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `test:` - Tests
- `refactor:` - Code refactoring

## License

MIT

## Author

Your Name

**Note:** This is a development project with hardcoded users and in-memory storage. For production use, implement:
- Database integration (PostgreSQL, MongoDB, etc.)
- Proper user registration and password hashing
- Rate limiting
- Request logging
- Environment-specific configurations
- Docker containerization