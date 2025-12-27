# TODO List for Secure Personal Cloud Locker Website

## Backend Setup
- [x] Create backend/package.json with dependencies (express, mongoose, bcryptjs, jsonwebtoken, multer, cors, dotenv)
- [x] Create backend/server.js: Main Express server setup, middleware, routes, MongoDB connection

## Database Models
- [x] Create models/User.js: User schema with email, password
- [x] Create models/Phone.js: Phone schema linked to user
- [x] Create models/Email.js: Email schema linked to user
- [x] Create models/PersonalInfo.js: Key-value personal info linked to user
- [x] Create models/File.js: File metadata linked to user

## Authentication System
- [x] Create routes/auth.js: Signup, login routes with JWT
- [x] Create middleware/auth.js: JWT verification middleware

## Data Routes
- [x] Create routes/data.js: CRUD routes for phones, emails, personal info, protected by auth

## File Upload System
- [x] Create routes/upload.js: Multer setup for image/document uploads, protected

## Frontend Pages
- [x] Create frontend/index.html: Landing page
- [x] Create frontend/signup.html: Signup form
- [x] Create frontend/login.html: Login form
- [x] Create frontend/dashboard.html: Dashboard with sections for CRUD and uploads
- [x] Create frontend/styles.css: Basic styling
- [x] Create frontend/app.js: Vanilla JS for form submissions, API calls, JWT handling

## Instructions and Testing
- [x] Provide step-by-step instructions for setup and running in VS Code
- [x] Install backend dependencies (npm install)
- [x] Set up MongoDB Atlas connection string in .env
- [x] Run the server (npm start)
- [x] Open frontend in browser
- [x] Test signup, login, CRUD operations, file uploads
