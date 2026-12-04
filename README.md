# Node.js Backend Learning – Todo REST API

A learning project built with Node.js, Express.js, and MongoDB. The goal is to understand backend development step by step, starting with REST APIs and progressing toward production-ready backend architecture.

## Project Overview

The application has two main modules:

### 1. Authentication

- User registration
- User login
- JWT-based authentication
- Get the authenticated user's profile

### 2. Todo Management

- Create a todo
- Get all todos belonging to the authenticated user
- Get a single todo
- Update a todo
- Mark a todo as complete
- Delete a todo

**Authorization rule:** A user must only be able to view, update, complete, or delete their own todos.

## Technology Stack

| Technology   | Purpose                                     |
| ------------ | ------------------------------------------- |
| Node.js      | JavaScript runtime for the backend          |
| Express.js   | REST API framework                          |
| MongoDB      | Database                                    |
| Mongoose     | MongoDB object modeling                     |
| bcryptjs     | Password hashing                            |
| jsonwebtoken | JWT creation and verification               |
| dotenv       | Environment variable management             |
| cors         | Cross-origin request handling               |
| Nodemon      | Automatic server restart during development |

## API Endpoints

Base URL for local development: `http://localhost:5000`

### Authentication

| Method | Endpoint             | Purpose                              |
| ------ | -------------------- | ------------------------------------ |
| POST   | `/api/auth/register` | Create an account                    |
| POST   | `/api/auth/login`    | Log in                               |
| GET    | `/api/auth/profile`  | Get the authenticated user's profile |

### Todos

| Method | Endpoint                  | Purpose                            |
| ------ | ------------------------- | ---------------------------------- |
| POST   | `/api/todos`              | Create a todo                      |
| GET    | `/api/todos`              | Get the authenticated user's todos |
| GET    | `/api/todos/:id`          | Get one todo                       |
| PUT    | `/api/todos/:id`          | Update a todo                      |
| PATCH  | `/api/todos/:id/complete` | Mark a todo as complete            |
| DELETE | `/api/todos/:id`          | Delete a todo                      |

Protected endpoints require a valid access token, typically sent using:

```http
Authorization: Bearer <your-jwt-token>
```

## Project Structure

```text
todo-backend/
├── config/
│   └── database.js
├── models/
│   ├── user.model.js
│   └── todo.model.js
├── routes/
│   ├── auth.routes.js
│   └── todo.routes.js
├── controllers/
│   ├── auth.controller.js
│   └── todo.controller.js
├── middleware/
│   └── auth.middleware.js
├── services/
│   ├── auth.service.js
│   └── todo.service.js
├── utils/
│   └── generateToken.js
├── .env
├── .gitignore
├── package.json
└── server.js
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB running locally or a MongoDB Atlas connection
- Postman, Insomnia, or another API client

### 1. Install dependencies

```bash
npm install
```

If setting up the project from scratch, the main dependencies are:

```bash
npm install express mongoose bcryptjs jsonwebtoken dotenv cors
npm install --save-dev nodemon
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/todo_db
JWT_SECRET=replace_with_a_long_random_secret
```

Use a strong, randomly generated secret. Never commit `.env` or real credentials to version control.

### 3. Run the development server

```bash
npm run dev
```

Run in production mode:

```bash
npm start
```

Ensure `package.json` contains these scripts:

```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```

### 4. Test the server

Open:

```text
http://localhost:5000/
```

If the root route is configured, it should return a response indicating that the Todo API is running.

## Security and Development Notes

- Hash passwords before storing them; never store plain-text passwords.
- Verify JWTs in authentication middleware.
- Validate request bodies and route parameters.
- Enforce ownership checks on every todo operation.
- Keep secrets in environment variables.
- Use centralized error handling and appropriate HTTP status codes.
- Do not expose sensitive user or server details in API responses.

## Learning Roadmap

The planned learning path is:

1. Advanced Node.js fundamentals
2. Advanced MongoDB and Mongoose
3. Professional API architecture
4. Authentication and backend security
5. E-commerce REST API project
6. WebSockets and Socket.IO
7. Redis and caching
8. Background jobs and queues
9. Testing with Jest or a suitable test framework
10. Docker, deployment, and CI/CD

## Learning Progress

This README documents the project and its planned direction. Track the exact completed chapters, current stopping point, exercises, and next lesson in a separate `NODE_JS_LEARNING_PROGRESS.md` file.

When starting a new chat, provide the latest progress file and ask:

> Continue my Node.js learning from this progress file. Do not repeat completed chapters. Start from the next unfinished topic.

## License

This project is for learning and practice. Add a license if you intend to distribute or publish it.
