Sure! Here's a **comprehensive README** for your SocialSphere MERN project that explains the setup, features, and usage clearly. You can copy this to your `README.md` file.

---

# SocialSphere – Social Media App (MERN Stack)

## **Project Description**

SocialSphere is a full-stack social media application built with the **MERN stack** (MongoDB, Express, React, Node.js). It allows users to **register, login, create posts, comment, follow/unfollow users**, and view posts and profiles.

---

## **Features**

### **Authentication**

* Register a new user
* Login and receive JWT token for secure access

### **Posts**

* Create, read, update, and delete posts
* Add comments to posts

### **User Interaction**

* Follow and unfollow other users
* View user profiles, followers, and following

---

## **Technologies Used**

* **Frontend:** React (Vite), React Router, Axios
* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Mongoose ORM)
* **Authentication:** JWT (JSON Web Token)
* **Other:** dotenv, cors, bcryptjs

---

## **Project Structure**

```
backend/
├─ models/        # MongoDB schemas
├─ routes/        # API routes (auth.js, post.js, user.js)
├─ middleware/    # Auth middleware
├─ server.js      # Express server entry point
├─ .env           # Environment variables
├─ package.json
frontend/
├─ src/
│  ├─ pages/      # React pages (Home, Login, Register, Profile)
│  ├─ components/ # Navbar, Post
│  ├─ api/        # Axios API setup
│  ├─ main.jsx
│  ├─ App.jsx
│  └─ styles.css
├─ package.json
```

---

## **Installation & Setup**

### **Backend**

1. Navigate to backend folder:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

4. Start server:

```bash
nodemon server.js
```

### **Frontend**

1. Navigate to frontend folder:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start frontend server:

```bash
npm run dev
```

4. Open URL from Vite (e.g., `http://localhost:5173`)

---

## **API Endpoints**

### **Auth**

* `POST /api/auth/register` – Register new user
* `POST /api/auth/login` – Login user

### **Posts**

* `GET /api/posts` – Get all posts
* `POST /api/posts` – Create post (requires JWT)
* `PUT /api/posts/:id` – Update post (requires JWT)
* `DELETE /api/posts/:id` – Delete post (requires JWT)
* `POST /api/posts/:id/comments` – Add comment to post (requires JWT)

### **Users**

* `POST /api/users/:id/follow` – Follow a user (requires JWT)
* `POST /api/users/:id/unfollow` – Unfollow a user (requires JWT)
* `GET /api/users/:id` – Get user profile

---

## **Usage**

1. Register a new account
2. Login and save JWT token
3. Create posts, comment, and follow/unfollow users
4. View posts and profiles in the frontend

---

## **Notes**

* Make sure **MongoDB** is running locally or via cloud service (Atlas).
* Store JWT token in **localStorage** for frontend API calls.
* All sensitive data like **JWT\_SECRET** and **Mongo URI** should remain in `.env` and not pushed to GitHub.

---

## **License**

This project is **open-source** and free to use for learning purposes.

---
