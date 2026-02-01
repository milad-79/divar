# Divar Clone (Node.js + Express)

A full‑stack **Divar‑like classified ads platform** built with **Node.js, Express, MongoDB, and EJS**. This project demonstrates a production‑ready Express application with authentication, file uploads, server‑side rendering, Swagger API docs, and Dockerized deployment.

---

## ✨ Features

- User authentication (JWT + cookies)
- Classified ads CRUD
- Image upload with Multer
- Server‑side rendering with **EJS** and layouts
- RESTful APIs with **Swagger** documentation
- MongoDB with **Mongoose**
- Jalali (Persian) date support
- Method override for PUT/DELETE in forms
- Docker & Docker Compose support
- Mongo Express admin UI

---

## 🛠 Tech Stack

- **Backend:** Node.js, Express
- **Database:** MongoDB (Mongoose)
- **View Engine:** EJS + express‑ejs‑layouts
- **Auth:** JWT, cookies
- **API Docs:** Swagger (swagger‑jsdoc, swagger‑ui‑express)
- **Dev Tools:** Nodemon
- **Containerization:** Docker, Docker Compose

---

## 📁 Project Structure

```text
.
├── main.js
├── package.json
├── docker-compose.yaml
├── Dockerfile
├── .env
├── public/            # Static assets (CSS, images, icons)
├── src/
│   ├── app.routes.js
│   ├── config/
│   │   ├── mongoose.config.js
│   │   └── swagger.config.js
│   ├── modules/       # Domain modules (users, ads, etc.)
│   ├── common/
│   │   └── exception/
│   └── views/         # EJS templates
└── README.md
```

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/divar
COOKIE_SECRET_KEY=your_cookie_secret
JWT_SECRET=your_jwt_secret
```

> When using Docker, most variables are already configured in `docker-compose.yaml`.

---

## 🚀 Running the Project

### 1️⃣ Local Development

```bash
npm install
npm start
```

The app will be available at:

```
http://localhost:3000
```

---

### 2️⃣ Docker (Recommended)

Make sure Docker and Docker Compose are installed, then run:

```bash
docker compose up --build
```

Services:

- App: http://localhost:3000
- Mongo Express: http://localhost:8081

Mongo Express credentials (default):

- **Username:** admin
- **Password:** admin123

---

## 📚 API Documentation (Swagger)

Swagger UI is available at:

```
http://localhost:3000/api-docs
```

It provides full documentation of all REST endpoints.

---

## 🧪 Scripts

```bash
npm start        # Start with nodemon
```

---

## 📦 Production Notes

- Uses Node.js 22 in Docker
- Memory limits configured in `docker-compose.yaml`
- MongoDB runs with authentication enabled
- Ready for deployment with minimal changes

---

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

---

## 📄 License

ISC License

---

## 💡 Inspiration

Inspired by **Divar.ir**, built for learning and demonstration purposes.

