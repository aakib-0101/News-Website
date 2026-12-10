# 🗞️ DailyNews

### A Modern Full-Stack News Publishing Platform

**Your News. Your Stories. Your Platform.**

DailyNews is a full-stack news publishing and content management platform built using the MERN stack. It provides readers with a seamless news experience while giving editors and administrators powerful tools to create, manage, and publish content.

\<p align="center">
&#x20; \<a href="[https://news-website-zeta.vercel.app](https://news-website-zeta.vercel.app)">
&#x20;   \<img src="[https://img.shields.io/badge/LIVE%20DEMO-Explore%20DailyNews-black?style=for-the-badge&logo=vercel](https://img.shields.io/badge/LIVE%20DEMO-Explore%20DailyNews-black?style=for-the-badge\&logo=vercel)" alt="Live Demo"/>
&#x20; \</a>
&#x20; \<a href="[https://dailynews-backend.onrender.com](https://dailynews-backend.onrender.com)">
&#x20;   \<img src="[https://img.shields.io/badge/BACKEND-API%20LIVE-46E3B7?style=for-the-badge&logo=render](https://img.shields.io/badge/BACKEND-API%20LIVE-46E3B7?style=for-the-badge\&logo=render)" alt="Backend API"/>
&#x20; \</a>
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black](https://img.shields.io/badge/React-61DAFB?style=flat-square\&logo=react\&logoColor=black)"/>
&#x20; \<img src="[https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white](https://img.shields.io/badge/Vite-646CFF?style=flat-square\&logo=vite\&logoColor=white)"/>
&#x20; \<img src="[https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white](https://img.shields.io/badge/Node.js-339933?style=flat-square\&logo=nodedotjs\&logoColor=white)"/>
&#x20; \<img src="[https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white](https://img.shields.io/badge/Express-000000?style=flat-square\&logo=express\&logoColor=white)"/>
&#x20; \<img src="[https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white](https://img.shields.io/badge/MongoDB-47A248?style=flat-square\&logo=mongodb\&logoColor=white)"/>
&#x20; \<img src="[https://img.shields.io/badge/JWT-Authentication-purple?style=flat-square&logo=jsonwebtokens](https://img.shields.io/badge/JWT-Authentication-purple?style=flat-square\&logo=jsonwebtokens)"/>
\</p>

---

## 🌐 Live Application

| Service         | Link                                                    |
| --------------- | ------------------------------------------------------- |
| **Frontend**    | [Visit DailyNews](https://news-website-zeta.vercel.app) |
| **Backend API** | [View API](https://dailynews-backend.onrender.com)      |

> **Note:** The backend is hosted on Render's free tier. After inactivity, the first request may take approximately 30–50 seconds while the server starts.

---

## ✨ Features & Capabilities

### 📰 1. Modern News Reading Experience

- Browse the latest published articles.
- Filter news by categories.
- Search articles instantly.
- Navigate through articles with pagination.
- Bookmark and save favorite stories.
- Enjoy a clean, newspaper-inspired interface.

### ✍️ 2. Advanced Block-Based Article Editor

- Create and publish rich-content articles.
- Build articles using modular content blocks.
- Format text using **Bold, Italic and Underline**.
- Insert hyperlinks and external resources.
- Upload and display images.
- Add video uploads and YouTube embeds.
- Preview articles before publishing.

### 📂 3. Draft & Publishing Management

- Create and edit articles.
- Save unfinished articles as drafts.
- Preview content before publishing.
- Update previously published stories.
- Manage the publishing workflow.

### 🔐 4. Secure Authentication System

- JWT-based authentication.
- Password hashing using bcrypt.
- Protected routes and role-based permissions.
- Persistent login sessions.
- Controlled access to administrative features.

### 👑 5. Super Admin Dashboard

- Manage platform-wide articles.
- Delete articles across the platform.
- View registered users.
- Promote or demote user roles.
- Manage publishing permissions.

---

## 🛡️ Role-Based Access Control

DailyNews features three distinct user roles, each with its own permissions and responsibilities.

### 👤 Reader

\<sub>Access level: Content consumption\</sub>

- Read published news.
- Browse and search articles.
- Filter articles by category.
- Bookmark favorite stories.

### ✍️ News Editor

\<sub>Access level: Content creation and publishing\</sub>

- All Reader permissions.
- Create new articles.
- Edit own articles.
- Save articles as drafts.
- Publish and manage own content.

### 👑 Super Admin

\<sub>Access level: Complete platform administration\</sub>

- All Reader and Editor permissions.
- Manage all platform articles.
- Edit and delete any article.
- View registered users.
- Promote or demote user roles.
- Control platform-wide publishing access.

### Permission Comparison

| Permissions            | 👤 Reader | ✍️ Editor | 👑 Super Admin |
| :--------------------- | :-------: | :-------: | :------------: |
| Read published news    |     ✅     |     ✅     |        ✅       |
| Search and filter news |     ✅     |     ✅     |        ✅       |
| Bookmark articles      |     ✅     |     ✅     |        ✅       |
| Create articles        |     —     |     ✅     |        ✅       |
| Edit own articles      |     —     |     ✅     |        ✅       |
| Save drafts            |     —     |     ✅     |        ✅       |
| Publish articles       |     —     |     ✅     |        ✅       |
| Manage all articles    |     —     |     —     |        ✅       |
| Delete any article     |     —     |     —     |        ✅       |
| View registered users  |     —     |     —     |        ✅       |
| Manage user roles      |     —     |     —     |        ✅       |

---

## 🧰 Technology Stack

| Category              | Technologies         |
| :-------------------- | :------------------- |
| **Frontend**          | React.js, Vite       |
| **Routing**           | React Router         |
| **State Management**  | Context API          |
| **API Communication** | Axios                |
| **Backend**           | Node.js, Express.js  |
| **Database**          | MongoDB, Mongoose    |
| **Authentication**    | JSON Web Token (JWT) |
| **Password Security** | bcrypt               |
| **Validation**        | Express Validator    |
| **Media Storage**     | Cloudinary           |
| **Frontend Hosting**  | Vercel               |
| **Backend Hosting**   | Render               |

---

## 🏗️ Project Structure

```text
DailyNews/
│
├── index.js
├── package.json
├── .env
├── README.md
│
└── frontend/
    └── vite-project/
        ├── public/
        ├── src/
        │   ├── components/
        │   ├── pages/
        │   ├── context/
        │   ├── assets/
        │   └── App.jsx
        ├── package.json
        └── .env
```

*Note: This is an illustrative overview of the main application structure.*

---

## 🚀 Installation & Setup

Follow these steps to run DailyNews locally.

### Prerequisites

- Node.js
- MongoDB connection string
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/aakib-0101/News-Website.git
cd News-Website
```

### 2. Install Backend Dependencies

```bash
npm install
```

### 3. Configure Backend Environment

Create a `.env` file in the root directory.

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

Add other required environment variables for authentication and media storage as configured in your backend.

### 4. Start the Backend

```bash
npm start
```

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend/vite-project
npm install
```

### 6. Configure Frontend Environment

Create a `.env` file inside `frontend/vite-project`.

```env
VITE_API_URL=http://localhost:3000
```

### 7. Start the Frontend

```bash
npm run dev
```

Open the local URL displayed in your terminal.

---

## 🔮 Future Enhancements

- Real-time breaking news notifications.
- Advanced analytics dashboard.
- Article readership statistics.
- Social media sharing integration.
- Editorial scheduling.
- AI-powered article recommendations.

---

## 👨‍💻 Developer

### Mohd Aakib

**Full-Stack Developer | MERN Stack Enthusiast**



[View DailyNews Repository](https://github.com/aakib-0101/News-Website)

---

\<p align="center">   \<b>⭐ If you like DailyNews, consider giving the repository a star!\</b>   \<br/>   Built with ❤️ using the MERN Stack. \</p>
