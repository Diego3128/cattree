### Frontend Architecture

The frontend follows a modular, feature-oriented architecture designed for scalability, maintainability, and clean separation of concerns.

---

#### Folder Structure

- **`public/`**: Static assets including images, brand icons, and media files.
  - **`_redirects`**: Configuration file for SPA routing host environments (redirects all wildcard paths to `index.html`).
- **`src/`**: Application source code.
  - **`auth/`**: Authentication state management, providing global auth context and custom hooks.
  - **`components/`**: Reusable TSX UI components used throughout the application.
  - **`config/`**: Global client configurations and API service abstractions.
    - **`axios.ts`**: Axios instance configuration with base headers and interceptors.
    - **`CattreeApi.ts`**: API wrapper methods for link and profile endpoints.
    - **`services/AuthService.ts`**: Dedicated HTTP service methods for authentication endpoints.
  - **`data/`**: Static datasets, constant arrays, and mock configurations.
  - **`helpers/`**: Utility functions and helper methods (e.g., `validateURL()`).
  - **`interfaces/`**: TypeScript type definitions and interfaces for domain entities and forms (e.g., `User`, `SocialLink`, `RegisterForm`).
  - **`layouts/`**: Top-level layout wrappers defining structural shells (e.g., `AppLayout.tsx`, `AuthLayout.tsx`, `GeneralLayout.tsx`).
  - **`views/`**: Page-level components corresponding to specific application routes.
  - **`router.tsx`**: Centralized React Router configuration mapping URLs to layouts and views.
  - **`index.css`**: Global styles and Tailwind CSS directives.
  - **`main.tsx`**: Application entry point that mounts the React root component.
- **`index.html`**: Primary HTML template file for Vite.
- **`.env.local`**: Environment variables for client-side configuration (e.g., `VITE_BACKEND_URL`).

---

#### Navigation & Layout Flow

All client requests enter through `router.tsx` and are rendered within nested layout wrappers.

**Example Route Flow: `/admin`**

1. **Route Resolution (`router.tsx`)**  
   The URL `/admin` matches and loads the designated layout hierarchy: `<GeneralLayout />` $\rightarrow$ `<AppLayout />` $\rightarrow$ `<LinkTreeView />`.

2. **Authentication Check (`<AppLayout />`)**  
   The layout checks the global auth context. If unauthenticated, the user is automatically redirected to the login route (`/auth/login`).

3. **View Rendering (`<LinkTreeView />`)**  
   If authenticated, the view mounts inside `<AppLayout />` and fetches the user's links using TanStack Query.