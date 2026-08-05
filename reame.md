# 📚 Personal Book Manager API

A simple REST API for the **Personal Book Manager** application.

This project allows users to create an account, log in securely, and manage their own personal book collection.

---

# 🚀 Features

- User Registration
- User Login
- User Logout
- JWT Authentication
- Add a Book
- Get All Books
- Get a Single Book
- Update a Book
- Delete a Book
- Filter Books by Status
- Filter Books by Tags

---

# 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Token)
- bcrypt
- Cookie Parser
- dotenv

---

# 📁 Project Structure

```text
src/
│
├── controllers/
├── models/
├── routes/
├── middlewares/
├── validators/
├── utils/
├── db/
├── app.js
└── index.js
```

---

# 📦 Installation

Clone the repository.

```bash
git clone <your-repository-url>
```

Move into the project folder.

```bash
cd The-Personal-Book-Manager-API
```

Install dependencies.

```bash
npm install
```

---

# ⚙️ Environment Variables

Create a `.env` file in the root folder.

Example:

```env
PORT=8000

MONGODB_URI=your_mongodb_connection_string

ACCESS_TOKEN_SECRET=your_access_secret

ACCESS_TOKEN_EXPIRY=1d

REFRESH_TOKEN_SECRET=your_refresh_secret

REFRESH_TOKEN_EXPIRY=10d

CLIENT_URL=http://localhost:3000
```

---

# ▶️ Run the Project

Development

```bash
npm run dev
```

Production

```bash
npm start
```

The server will start on:

```text
http://localhost:8000
```

---

# 📖 API Endpoints

## Authentication

| Method | Endpoint            | Description         |
| ------ | ------------------- | ------------------- |
| POST   | /api/v1/auth/signin | Register a new user |
| POST   | /api/v1/auth/login  | Login               |
| POST   | /api/v1/auth/logout | Logout              |
| GET    | /api/v1/auth/me     | Get logged in user  |

---

## Books

| Method | Endpoint          | Description    |
| ------ | ----------------- | -------------- |
| GET    | /api/v1/books     | Get all books  |
| GET    | /api/v1/books/:id | Get one book   |
| POST   | /api/v1/books     | Add a new book |
| PUT    | /api/v1/books/:id | Update a book  |
| DELETE | /api/v1/books/:id | Delete a book  |

---

# 🔒 Authentication

This API uses **JWT Authentication**.

After login, an access token is stored in an HTTP-only cookie. Protected routes require a valid logged-in user.

---

# 📚 Book Status

Books can have one of these statuses:

- Want to Read
- Reading
- Completed

---

# 🧪 Testing

You can test the API using:

- Postman
- Thunder Client
- Insomnia

---

# 🌐 Frontend

The frontend is built with **Next.js** and communicates with this API.

---

# 👨‍💻 Author

**Sanket Chavan**

MERN Stack Developer

---

# 📄 License

This project is made for learning and assignment purposes.
