# Engineering Decisions Log

This file records meaningful architectural and engineering decisions made while modifying this repository. Each code change should add a dated entry describing what changed, why it was chosen, and how it affects execution.

## Current Execution Flow

### Server Startup

- `server/server.js` is the main server entry point.
- `dotenv` loads environment variables from the environment file.
- `server.js` imports the Express application from `server/app/app.js` and the MongoDB connector from `server/app/config/db.js`.
- `startServer()` validates the database configuration through `connectDB()` and waits for the Mongoose connection.
- After the database connection succeeds, `app.listen()` starts the HTTP server on `process.env.PORT` or port `8080`.
- If startup fails, the error is logged and the process exits with status `1`.

### Request Flow

- Express parses JSON request bodies through `express.json()`.
- `/api/health` is handled by `healthRoutes.js`, which calls `getHealth()` in `healthController.js`.
- `/api/users` is handled by `userRoutes.js`, which calls the corresponding functions in `userController.js`:
  - `GET /api/users` -> `getUsers()` -> `User.find()`
  - `POST /api/users` -> `createUser()` -> `User.create()`
  - `GET /api/users/:id` -> `getUserById()` -> `User.findById()`
  - `PUT /api/users/:id` -> `updateUser()` -> `User.findByIdAndUpdate()`
  - `DELETE /api/users/:id` -> `deleteUser()` -> `User.findByIdAndDelete()`
- `UserModel.js` defines the Mongoose schema and model used by the user controller.
- The final Express error middleware converts duplicate-key and validation errors to API responses and returns a generic `500` response for other errors.

```mermaid
flowchart TD
    A[server/server.js] --> B[dotenv configuration]
    A --> C[connectDB]
    C --> D[(MongoDB via Mongoose)]
    C --> E[Express app]
    E --> F[express.json]
    F --> G[/api/health]
    F --> H[/api/users]
    G --> I[healthController.getHealth]
    H --> J[userController]
    J --> K[UserModel]
    K --> D
    E --> L[Error middleware]
```

## Decisions

### 2026-08-21: Establish a repository decision log

- **Decision:** Create `decisions.md` in the repository root and maintain it for every meaningful code modification, refactor, or addition.
- **Why this approach:** A single, versioned Markdown document keeps architectural reasoning and execution-flow knowledge close to the codebase. Timestamped entries make later review and onboarding easier.
- **Impact on execution flow:** None. This is documentation-only and does not alter runtime behavior.

### 2026-08-21: Document the existing server flow before further changes

- **Decision:** Treat `server/server.js` as the startup boundary and trace requests through `app.js`, routes, controllers, and the Mongoose model.
- **Why this approach:** These modules are the current ownership boundaries that directly control startup, routing, request behavior, and persistence. Recording them gives future entries a stable baseline for explaining changed behavior.
- **External dependencies:** The existing `express`, `dotenv`, and `mongoose` dependencies are retained because they are already the project’s runtime foundations: Express provides HTTP routing and middleware, dotenv provides environment configuration, and Mongoose manages the MongoDB connection and model layer. No dependency was added for this documentation change.
- **Impact on execution flow:** None. The documented flow reflects the current implementation and is not a runtime change.

## Recent Cycle Changes

- Added this file at the repository root.
- No application source code, route behavior, dependency configuration, or runtime execution was changed in this cycle.

## Interactive Verification Quiz

Before a future major code change is accepted or merged, answer these three questions to verify understanding:

1. What must complete successfully before the Express server begins listening, and where is that sequence implemented?
2. Which route and controller handle `POST /api/users`, and which model operation persists the new user?
3. How does the application translate a duplicate email error into an HTTP response?

Future major-change entries should add a new three-question quiz focused on that change and its effect on the execution flow. Changes should not be marked final or presented for acceptance until the quiz is answered correctly.
