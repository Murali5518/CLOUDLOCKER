# Secure Personal Cloud Locker Website

A secure web application for storing personal information including phone numbers, email addresses, personal data, and files (photos and documents). Built with Node.js, Express, MongoDB Atlas, and vanilla JavaScript.

## Features

- **User Authentication**: Secure signup and login with JWT tokens and bcrypt password hashing
- **Phone Numbers**: CRUD operations for storing phone numbers with labels
- **Email Addresses**: CRUD operations for storing email addresses with labels
- **Personal Information**: Key-value storage for personal data
- **File Uploads**: Secure upload of photos and documents with Multer
- **User Isolation**: Each user can only access their own data
- **Responsive Design**: Clean, beginner-friendly interface

## Tech Stack

- **Frontend**: HTML, CSS, Vanilla JavaScript
- **Backend**: Node.js + Express
- **Database**: MongoDB Atlas (cloud)
- **Authentication**: JWT + bcrypt
- **File Uploads**: Multer

## Project Structure

```
personal-cloud-locker/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Phone.js
│   │   ├── Email.js
│   │   ├── PersonalInfo.js
│   │   └── File.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── data.js
│   │   └── upload.js
│   ├── middleware/
│   │   └── auth.js
│   ├── uploads/          # Uploaded files stored here
│   ├── .env              # Environment variables
│   ├── package.json
│   └── server.js
└── frontend/
    ├── index.html        # Landing page
    ├── login.html        # Login page
    ├── signup.html       # Signup page
    ├── dashboard.html    # Main dashboard
    ├── styles.css        # CSS styles
    └── app.js            # JavaScript functionality
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account (free tier available)
- VS Code or any code editor

### 1. Clone or Download the Project

Download the project files to your local machine.

### 2. Set Up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas) and create a free account
2. Create a new cluster (free tier)
3. Create a database user with read/write permissions
4. Get your connection string from the "Connect" button
5. Whitelist your IP address (or 0.0.0.0/0 for testing)

### 3. Configure Environment Variables

1. Open `backend/.env` file
2. Replace the MongoDB URI with your actual connection string:
   ```
   MONGODB_URI=mongodb+srv://yourusername:yourpassword@cluster0.xxxxx.mongodb.net/personal-cloud-locker?retryWrites=true&w=majority
   ```
3. Change the JWT secret to a strong random string:
   ```
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ```

### 4. Install Backend Dependencies

Open a terminal in VS Code and navigate to the backend folder:

```bash
cd personal-cloud-locker/backend
npm install
```

### 5. Start the Backend Server

```bash
npm start
```

The server will run on http://localhost:5000

### 6. Open the Frontend

Open `frontend/index.html` in your web browser, or use VS Code's Live Server extension to serve the frontend files.

## Usage

1. **Signup**: Create a new account with email and password
2. **Login**: Login with your credentials
3. **Dashboard**: Access your personal cloud locker with different sections:
   - **Phone Numbers**: Add, edit, delete phone numbers
   - **Email Addresses**: Manage email addresses
   - **Personal Info**: Store key-value personal information
   - **Photos**: Upload and view images
   - **Documents**: Upload and download documents

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

### Data Management (Protected)
- `GET /api/data/phones` - Get user's phones
- `POST /api/data/phones` - Add phone
- `PUT /api/data/phones/:id` - Update phone
- `DELETE /api/data/phones/:id` - Delete phone

- `GET /api/data/emails` - Get user's emails
- `POST /api/data/emails` - Add email
- `PUT /api/data/emails/:id` - Update email
- `DELETE /api/data/emails/:id` - Delete email

- `GET /api/data/personal-info` - Get user's personal info
- `POST /api/data/personal-info` - Add personal info
- `PUT /api/data/personal-info/:id` - Update personal info
- `DELETE /api/data/personal-info/:id` - Delete personal info

### File Uploads (Protected)
- `POST /api/upload/photo` - Upload photo
- `POST /api/upload/document` - Upload document
- `GET /api/upload/files` - Get user's files
- `DELETE /api/upload/files/:id` - Delete file

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- User data isolation (users can only access their own data)
- File upload restrictions (images and documents only)
- File size limits (10MB max)
- CORS enabled for frontend requests

## Development

To run in development mode with auto-restart:

```bash
npm run dev
```

(Note: You'll need to install nodemon globally or add it as a dev dependency)

## Deployment

For production deployment:

1. Set strong JWT secret and MongoDB credentials
2. Configure proper CORS origins
3. Set up file storage (consider cloud storage like AWS S3 for production)
4. Use environment variables for all sensitive data
5. Set up proper error handling and logging

## Contributing

This is a beginner-friendly project. Feel free to improve the code, add features, or fix bugs!

## License

MIT License - feel free to use this project for learning and personal use.
