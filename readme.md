# Cattree

Cattree is a full-stack bio-link platform that allows users to consolidate their social media presence, content, and personal links into a single, highly customizable profile page.

## Key Features

- **Custom Public Profile**: Clean and responsive link-in-bio interface for visitors.
- **Drag-and-Drop Reordering**: Interactive link management using `@dnd-kit` for real-time sorting.
- **Profile Customization**: Manage social links, descriptions, and user attributes dynamically.
- **User Availability Check**: Check handle and username availability directly from the home page.


---

## Preview

### Public Profile Page
View what visitors see when navigating to your custom handle.

![Public Page View](./frontend/public/pictures/public-page.jpg)

### Profile Management
Configure personal details, profile descriptions, and general account settings.

![Admin Profile Page](./frontend/public/pictures/admin-profile.jpg)

### Link Manager & Sorting
Add, enable, disable, and drag-and-drop your links into your preferred order.

![Admin Link Management](./frontend/public/pictures/admin-link.jpg)

### Home Page & Handle Search
Search and claim your custom handle right from the landing page.

![Home Page View](./frontend/public/pictures/home.jpg)

---

## Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS, `@dnd-kit`, TanStack Query (React Query), Axios, react-router-dom
- **Backend**: Node.js, Express, Nodemon, formidable, cors, express-validator, jsonwebtoken, mongoose, cloudinary
- **Routing**: Vite / REST API architecture

---


## Local Development Setup

Follow these steps to run the backend and frontend services locally.

### Prerequisites

- Node.js (v18 or higher recommended)
- npm, pnpm, or yarn

### 1. Clone the Repository

```bash
git clone [https://github.com/Diego3128/cattree.git](https://github.com/Diego3128/cattree.git)
```

``` bash
cd cattree
```

### 2. Backend Setup

In your terminal, navigate to the backend directory, install the dependencies, and start the development server:

```bash
cd backend
npm install
npm run dev:nodemon:api

```

The API endpoints will be available at:
`http://localhost:4000/api/v1/`

### 3. Frontend Setup

In a new terminal window, navigate to the frontend directory, install the dependencies, and start the Vite development server:

```bash
cd frontend
npm install
npm run dev

```

Open your browser and navigate to:
`http://localhost:5173/`



This project is open source and free for everyone to use and change as they wish! 

BYEEEE.