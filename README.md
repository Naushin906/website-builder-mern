# WeBuilder - Drag-and-Drop Website Builder Platform

WeBuilder is a premium website builder platform similar to WordPress/Wix built using the MERN stack. It features user registration, JWT authentication, a modern templates dashboard, a custom GrapesJS drag-and-drop editor canvas, and project persistence to MongoDB.

## Features

- **JWT Authentication System**: Secure user signup and login. Redirects to login page after signup (no auto-login) and stores passwords using `bcryptjs` hashing.
- **Dynamic Projects Dashboard**: Showcases existing projects and a catalog of 6 pre-designed premium website templates.
- **GrapesJS Editor Integration**: A customizable drag-and-drop editor canvas with layout blocks, text boxes, headers, images, and CTA buttons. Supports inline text editing, custom styled style managers, undo/redo/clear commands, and live HTML/CSS output.
- **Fullscreen Preview**: Sandboxed iframe preview showing the exact layout of the user's saved website.
- **Project CRUD Operations**: Secure REST API endpoints for project saving, loading, listing, and deletion.

---

## Tech Stack

- **Frontend**: React.js, React Router v6, GrapesJS, Lucide React
- **Backend**: Node.js, Express, MongoDB (Mongoose), JSON Web Tokens (JWT), BcryptJS
- **Styling**: Premium Custom Vanilla CSS

---

## Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB running locally on `mongodb://localhost:27017` (or MongoDB Atlas)

### Setup & Installation

1. **Clone/Open the project directory**:
   ```bash
   cd /Users/Naushin/.gemini/antigravity/scratch/site-builder
   ```

2. **Backend Setup**:
   - Navigate to the backend folder:
     ```bash
     cd backend
     ```
   - Install dependencies:
     ```bash
     npm install
     ```
   - Review or update `.env` variables if necessary:
     ```env
     PORT=5001
     MONGODB_URI=mongodb://localhost:27017/site-builder
     JWT_SECRET=supersecretjwtkeyforwebsitebuilderapplication2026
     ```
   - Start the backend server:
     ```bash
     npm run dev
     ```

3. **Frontend Setup**:
   - Open a new terminal and navigate to the frontend folder:
     ```bash
     cd frontend
     ```
   - Install dependencies:
     ```bash
     npm install --legacy-peer-deps
     ```
   - Start the frontend dev server:
     ```bash
     npm run dev
     ```

4. **Verify Application**:
   - Open your browser to the local dev URL displayed (usually `http://localhost:5173`).
   - Register a new account, log in, select a template, and start building!
