# TaskFlow - Todo Application

## Project Overview
- **Name**: TaskFlow
- **Goal**: A simple and powerful todo list application with authentication
- **Features**: 
  - User authentication (signup/signin) using localStorage
  - Create, view, edit, and delete tasks
  - Mark tasks as complete/incomplete
  - Responsive design with light blue and white theme
  - Clean and modern UI

## Live URLs
- **Sandbox Development**: https://3000-in2jtj6uvws8mks1ij5ld-8f57ffe2.sandbox.novita.ai
- **Production**: (Will be available after Vercel deployment)

## Features

### ✅ Currently Completed
1. **Landing Page** - Welcome screen with TaskFlow branding
2. **User Authentication**
   - Sign up with full name, email, and password
   - Sign in with email and password
   - Sign out functionality
   - Data stored in browser localStorage
3. **Todo List Management**
   - Add new tasks with title and optional description
   - View all tasks in a clean list
   - Mark tasks as complete with checkbox
   - Delete tasks
   - Empty state message when no tasks exist
4. **User Interface**
   - Light blue (#14b8a6) and white color scheme
   - Responsive design for mobile and desktop
   - Smooth animations and transitions
   - "Developed by Abdul Rafay" footer with clickable link
5. **Data Persistence**
   - All data stored in browser localStorage
   - Tasks persisted per user email
   - Auto-login on page refresh if user logged in

### 🚧 Features Not Yet Implemented
1. Task editing (currently can only delete and re-create)
2. Task categories/tags
3. Task priority levels
4. Due dates for tasks
5. Task search and filtering
6. Task sorting options
7. Backend API integration
8. Cloud data synchronization
9. Email notifications
10. Task sharing with other users

## Functional Entry URIs

### Web Pages
- `GET /` - Main application (handles all views via client-side routing)

### API Routes (Placeholder for future use)
- `POST /api/auth/signup` - User registration
- `POST /api/auth/signin` - User login
- `GET /api/tasks` - Get user tasks

## Data Architecture

### Data Models
```typescript
// User Model
interface User {
  fullName?: string;
  email: string;
}

// Task Model
interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
}
```

### Storage Services
- **Browser localStorage** - Current implementation
  - `taskflow_user` - Stores current user information
  - `taskflow_tasks_{email}` - Stores tasks per user

### Data Flow
1. User signs up/signs in → Credentials stored in localStorage
2. User adds task → Task added to tasks array → Saved to localStorage
3. User toggles/deletes task → Tasks array updated → Saved to localStorage
4. Page refresh → User and tasks loaded from localStorage

## User Guide

### Getting Started
1. Open the application in your web browser
2. Click "Create an Account" to sign up or "Sign in to Dashboard" if you already have an account
3. Fill in your details and submit

### Managing Tasks
1. After login, you'll see the "My Todo List" dashboard
2. Use the "Add New Task" form to create a new task:
   - Enter a title (required, 1-200 characters)
   - Optionally add a description (max 1000 characters)
   - Click "Add Task"
3. Your tasks will appear below the form
4. Check the checkbox to mark a task as complete
5. Click "Delete" to remove a task
6. Click the menu icon (☰) in the top right to sign out

### Notes
- All data is stored locally in your browser
- Clearing browser data will delete all tasks
- Each user's tasks are stored separately by email

## Tech Stack
- **Framework**: Hono (Lightweight web framework)
- **Runtime**: Cloudflare Workers
- **Frontend**: HTML, CSS (Tailwind CSS via CDN), Vanilla JavaScript
- **Icons**: Font Awesome
- **Storage**: Browser localStorage
- **Build Tool**: Vite
- **Process Manager**: PM2 (for development)

## Deployment

### Status
✅ Development environment active
⏳ GitHub repository pending
⏳ Vercel deployment pending

### Development
```bash
# Install dependencies
npm install

# Build the project
npm run build

# Start development server (sandbox)
npm run dev:sandbox

# Or use PM2
pm2 start ecosystem.config.cjs
```

### Production Deployment
```bash
# Build for production
npm run build

# Deploy to Vercel (will be configured)
vercel deploy
```

## Recommended Next Steps

1. **Setup GitHub Repository**
   - Configure GitHub authentication in the sandbox
   - Push code to GitHub repository
   - Enable GitHub Pages or link with Vercel

2. **Deploy to Vercel**
   - Connect GitHub repository to Vercel
   - Configure build settings
   - Deploy production version

3. **Add Task Editing Feature**
   - Add edit button to each task
   - Create edit modal/form
   - Update task in localStorage

4. **Implement Backend Integration** (Optional)
   - Create API endpoints with Hono
   - Add Cloudflare D1 database
   - Sync data to cloud storage

5. **Add Advanced Features**
   - Task categories and tags
   - Due dates with calendar picker
   - Priority levels (high, medium, low)
   - Search and filter functionality
   - Dark mode toggle

## Developer Information
- **Developed by**: Abdul Rafay
- **Project Type**: Full-stack Todo Application
- **Last Updated**: 2026-02-07

## License
This project is for educational and personal use.
