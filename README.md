# Task App

A REST API for managing tasks and users, built with **Express** and **Mongoose**.
Authentication is handled via **JWT** tokens, and transactional emails are sent
through SendGrid. The API supports user registration/login, profile management,
and full CRUD operations on tasks.

## Getting started

### Install dependencies

```bash
npm install
```

### Environment variables

Environment-specific config files are read by `env-cmd` at startup:

| Environment | Config file          |
|-------------|----------------------|
| Development | `./config/dev.env`   |
| Test        | `./config/test.env`  |

Create these files (they are git-ignored) and populate them with the variables
your MongoDB connection, JWT secret, and SendGrid API key require.

### npm scripts

| Script      | Command                                              | Description                     |
|-------------|------------------------------------------------------|---------------------------------|
| `start`     | `npm start`                                          | Run the server with Node        |
| `dev`       | `npm run dev`                                        | Run with Nodemon (auto-restart) |
| `test`      | `npm test`                                           | Run Jest in watch mode          |

## Project structure

```
src/
├── app.js            # Express app setup and router mounting
├── index.js          # Server entry point (starts listening)
├── db/
│   └── mongoose.js   # Mongoose connection setup
├── middleware/
│   └── auth.js       # JWT authentication middleware
├── modals/
│   ├── task.js       # Mongoose Task model
│   └── user.js       # Mongoose User model
└── routers/
    ├── task.js       # Task routes
    └── user.js       # User routes
```
