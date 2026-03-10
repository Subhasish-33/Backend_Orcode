# Backend Application

A Node.js backend application for user management, built with Express.js and MongoDB.

## Features

- User model and controller
- RESTful API routes for users
- Middleware support
- MongoDB integration with Mongoose

## Installation

1. Clone the repository:
   ```
   git clone https://github.com/Subhasish-33/Backend_Orcode.git
   cd be
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up MongoDB (ensure MongoDB is running locally or provide connection string).

## Usage

Start the server:
```
npm start
```

The server will run on `http://localhost:3000` (or check server.js for port).

## API Endpoints

- `GET /users` - Get all users
- `POST /users` - Create a new user
- `GET /users/:id` - Get user by ID
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user

## Dependencies

- Express.js: Web framework
- Mongoose: MongoDB ODM
- Nodemon: Development tool for auto-restart

## Scripts

- `npm start`: Start the server with nodemon

## License

ISC