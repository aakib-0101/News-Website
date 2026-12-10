Note: The backend runs on Render's free tier. After a period of inactivity, the first request may take approximately 30–50 seconds to respond while the server starts.

✨ What Makes DailyNews Special?

DailyNews is designed to provide more than just a news-reading interface. It combines the experience of a digital newspaper with the functionality of a modern publishing system.

📰 A Seamless Reading Experience

Browse published news articles.

Explore news through category-based filtering.

Search for articles instantly.

Navigate content using pagination.

Bookmark articles and save favorites.

Enjoy a clean, newspaper-inspired interface.

✍️ Powerful Article Editor

Create and publish rich-content articles.

Build articles using modular content blocks.

Format text with bold, italic, and underline.

Add hyperlinks and external resources.

Upload and insert images.

Support video uploads and YouTube embeds.

Preview content before publishing.

📂 Complete Publishing Workflow

Create and manage articles.

Save unfinished articles as drafts.

Edit existing content.

Preview changes before publishing.

Publish stories when they are ready.

🔐 Secure Authentication

JWT-based authentication.

Password hashing using bcrypt.

Protected routes and role-based permissions.

Persistent login sessions across page refreshes.

Secure access to administrative features.

👑 Super Admin Dashboard

Access platform-wide content management.

Manage published articles.

Delete articles across the platform.

View registered users.

Promote or demote user roles.

Maintain control over publishing permissions.

🛡️ Role-Based Access Control

DailyNews implements a three-level permission system to separate reading, publishing, and platform administration.

Feature

Reader

Editor

Super Admin

Browse published news

✅

✅

✅

Search and filter articles

✅

✅

✅

Bookmark articles

✅

✅

✅

Create articles

❌

✅

✅

Edit own articles

❌

✅

✅

Save drafts

❌

✅

✅

Manage all platform articles

❌

❌

✅

Delete any article

❌

❌

✅

Manage user roles

❌

❌

✅

🧰 Technology Stack

Built using modern technologies from the JavaScript ecosystem.

Layer

Technology

Frontend

React.js

Build Tool

Vite

Routing

React Router

API Communication

Axios

State Management

Context API

Backend

Node.js

Server Framework

Express.js

Database

MongoDB

ODM

Mongoose

Authentication

JWT

Password Security

bcrypt

Validation

Express Validator

Media Storage

Cloudinary

Frontend Deployment

Vercel

Backend Deployment

Render

🏗️ Project Architecture

DailyNews/
│
├── index.js
├── package.json
├── .env
│
├── client/
│   └── vite-project/
│       ├── public/
│       ├── src/
│       │   ├── components/
│       │   ├── pages/
│       │   ├── context/
│       │   ├── assets/
│       │   └── App.jsx
│       ├── package.json
│       └── .env
│
└── README.md

The structure above represents the main application layout. Additional files and folders may vary.

🚀 Getting Started

Want to run DailyNews locally? Follow these steps.

Prerequisites

Make sure you have installed:

Node.js

MongoDB

Git

1. Clone the Repository

git clone https://github.com/aakib-0101/News-Website.git
cd News-Website

2. Install Backend Dependencies

npm install

3. Configure Backend Environment

Create a .env file in the project root.

PORT=3000
MONGO_URI=your_mongodb_connection_string

Add any additional credentials required by your media-storage configuration.

4. Start the Backend

npm start

5. Install Frontend Dependencies

Open a new terminal:

cd client/vite-project
npm install

6. Configure Frontend Environment

Create a .env file inside client/vite-project.

VITE_API_URL=http://localhost:3000

7. Start the Frontend

npm run dev

Open the local URL displayed by Vite in your browser.

🔮 Future Improvements

Potential additions to make the platform even more powerful:

Real-time breaking news notifications.

Advanced analytics dashboard.

Article view statistics.

Social media sharing integration.

Advanced editorial scheduling.

AI-powered article recommendations.

👨‍💻 Developer

Mohd Aakib

Full-Stack Developer | MERN Stack Enthusiast

Built with ❤️ using React, Node.js, Express, and MongoDB.

<p align="center">   <a href="https://github.com/aakib-0101">     <img src="https://img.shields.io/badge/GitHub-Mohd_Aakib-181717?style=for-the-badge&logo=github" alt="GitHub Profile"/>   </a>   <a href="https://github.com/aakib-0101/News-Website">     <img src="https://img.shields.io/badge/Repository-DailyNews-blue?style=for-the-badge&logo=github" alt="GitHub Repository"/>   </a> </p>

<p align="center">   ⭐ If you find DailyNews interesting, consider giving this repository a star!   <br/>   <b>Thanks for visiting DailyNews.</b> </p>