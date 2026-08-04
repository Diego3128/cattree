### Backend Architecture

The backend follows a lightweight, modular architecture designed for simplicity and maintainability.

---

#### Folder Structure

- **`config/`**: Houses environment configurations, database initialization scripts, and reusable core utilities.
  - **`adapters/`**: Wrapper classes and functions for third-party libraries (e.g., `jwt.adapter.ts`, `bcrypt.adapter.ts`). This isolates external dependencies from core business logic.
  - **`db/`**: Database connection logic and setup.
  - **`envs/`**: Environment variable configurations and validation schemas.
  -  **`middlewares/`**: Middleware functions for incoming request validations (E.g.: auth.middleware.ts: checks if authorization header is valid).

- **`dtos/`**: Data Transfer Objects used to validate, format, and sanitize incoming request payloads and outgoing API responses (e.g., `register-user.dto.ts`).

- **`handlers/`**: Controller logic for incoming requests. Route handlers process client requests, invoke business logic, and construct API responses.

- **`models/`**: Database models and entity definitions representing the core domain structures (e.g., `User.model.ts`).

- **`router.ts`**: Centralized API route definitions. Maps specific HTTP endpoints and middleware chains to their corresponding handler methods.

- **`server.ts`**: Express application setup. Configures global middleware including CORS, JSON body parsing, rate limiting, and attaches the primary router.

- **`index.ts`**: Entry point for the application. Establishes the database connection and bootstraps the Express server instance.

- **`.env`**: It's a secret 🤫


---

#### Request Lifecycle

Incoming requests pass through a structured middleware chain and handler pipeline based on the route and required business logic.

**Example Flow: Fetching the Authenticated User Profile**

`GET /api/v1/user`

1. **`server.ts` (Global Middlewares)**
   - CORS policy configuration
   - Global rate limiting
   - Body parsing (`express.json()` and `express.urlencoded()`)
   - Route mounting under `/api/v1`

2. **`router.ts` (Route-Specific Middlewares & Handlers)**
   - **`Auth.checkAuthToken`**: Validates the JWT in request headers. Returns a `401 Unauthorized` error if invalid, or calls `next()` to proceed.
   - **`AppHandler@getUser`**: Controller handler that retrieves the requested profile data and returns a `200 OK` response with the sanitized user payload.
