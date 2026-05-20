# Contributing

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd task-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment files**

   `./config/dev.env` — used by `npm run dev`:
   ```
   PORT=3000
   MONGODB_URL=mongodb://127.0.0.1:27017/task-app
   JWT_SECRET=your_dev_secret
   SENDGRID_API_KEY=your_sendgrid_key
   ```

   `./config/test.env` — used by `npm test`:
   ```
   PORT=3000
   MONGODB_URL=mongodb://127.0.0.1:27017/task-app-test
   JWT_SECRET=your_test_secret
   SENDGRID_API_KEY=your_sendgrid_key
   ```

   > Both files are git-ignored. Never commit secrets.

## Running the App

| Command       | Description                        |
|---------------|------------------------------------|
| `npm run dev` | Start dev server with auto-reload  |
| `npm test`    | Run the test suite                 |

## Branch Naming

| Prefix    | When to use              |
|-----------|--------------------------|
| `feat/*`  | New features             |
| `fix/*`   | Bug fixes                |

Examples: `feat/avatar-upload`, `fix/auth-token-expiry`

## Submitting Changes

1. Create a branch from `main` using the conventions above.
2. Make your changes and ensure `npm test` passes.
3. Open a pull request against `main` with a clear description of what and why.
