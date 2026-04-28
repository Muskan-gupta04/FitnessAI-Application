# 💪 FitnessAI-Application

A modern, AI-powered fitness application built with a microservices architecture. Track your fitness activities, receive personalized AI recommendations, and achieve your health goals with an intelligent fitness companion.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [API Services](#api-services)
- [Frontend](#frontend)
- [Database](#database)
- [Configuration](#configuration)
- [Contributing](#contributing)

---

## 🎯 Overview

FitnessAI-Application is a comprehensive fitness tracking platform that leverages AI to provide personalized workout recommendations, activity tracking, and fitness analytics. The application follows a microservices architecture with a React-based frontend, ensuring scalability, maintainability, and ease of deployment.

**Key Features:**
- 👤 User authentication and profile management
- 🏃 Activity tracking and logging
- 🤖 AI-powered fitness recommendations
- 📊 Real-time fitness analytics
- 🔐 Secure API gateway with OAuth2

---

## 🏛️ Architecture

The application follows a **microservices architecture** pattern with the following components:

```
┌─────────────────────────────────────────────────────────┐
│                   Frontend (React + Vite)               │
└──────────────────────┬──────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        ▼              ▼              ▼
  ┌──────────────────────────────────────────┐
  │         API Gateway (Spring Cloud)       │
  │      - OAuth2 Resource Server            │
  │      - Request Routing & Load Balancing  │
  └──────┬─────────────┬──────────┬─────────┘
         │             │          │
    ┌────▼──┐    ┌─────▼──┐  ┌──▼────────┐
    │ User  │    │Activity│  │   AI      │
    │Service│    │Service │  │  Service  │
    └────┬──┘    └─────┬──┘  └──┬────────┘
         │             │         │
    ┌────▼──┐    ┌─────▼──┐  ┌──▼────────┐
    │ MySQL │    │MongoDB │  │  MongoDB  │
    └───────┘    └────────┘  └───────────┘

  Service Discovery (Eureka)
  Configuration Server (Spring Cloud Config)
  Message Queue (RabbitMQ)
```

---

## 🛠️ Tech Stack

### Backend
- **Framework:** Spring Boot 3.5.3
- **Java Version:** 17
- **Microservices:** Spring Cloud 2025.0.0
  - Service Discovery: Netflix Eureka
  - API Gateway: Spring Cloud Gateway
  - Configuration: Spring Cloud Config Server
- **Databases:**
  - MySQL (User Service)
  - MongoDB (Activity & AI Services)
- **Message Queue:** RabbitMQ (AMQP)
- **Security:** OAuth2 Resource Server
- **Build Tool:** Maven
- **Libraries:** Lombok, Spring Data JPA, Spring WebFlux

### Frontend
- **Framework:** React 19.1.0
- **Build Tool:** Vite 7.0.4
- **State Management:** Redux Toolkit & React Redux
- **Routing:** React Router 7.6.3
- **HTTP Client:** Axios
- **Authentication:** OAuth2 Code PKCE Flow
- **UI Components:** DaisyUI
- **Styling:** Tailwind CSS 3.4.17
- **Icons:** React Icons

---

## 📁 Project Structure

```
FitnessAI-Application/
├── gateway/                    # API Gateway Service
│   └── pom.xml
├── userservice/                # User Management Service
│   └── pom.xml
├── activityservice/            # Activity Tracking Service
│   └── pom.xml
├── aiservice/                  # AI Recommendations Service
│   └── pom.xml
├── configserver/               # Configuration Server
│   └── pom.xml
├── eureka/                     # Service Discovery Server
│   └── pom.xml
├── fitness-app-frontend/       # React Frontend Application
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   └── App.jsx
│   └── index.html
└── README.md
```

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Java 17 or higher**
- **Maven 3.6+**
- **Node.js 18+** and npm
- **MySQL 8.0+**
- **MongoDB 5.0+**
- **RabbitMQ 3.10+**

---

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Muskan-gupta04/FitnessAI-Application.git
cd FitnessAI-Application
```

### 2. Backend Setup

#### Start Infrastructure Services

**MySQL:**
```bash
# Start MySQL server
mysql.server start

# Create database
mysql -u root -p -e "CREATE DATABASE fitness_db;"
```

**MongoDB:**
```bash
# Start MongoDB
mongod
```

**RabbitMQ:**
```bash
# Start RabbitMQ (using Docker recommended)
docker run -d --name rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:3.12-management
```

#### Build Backend Services

```bash
# Build all microservices
mvn clean install

# Or build individual services
cd eureka && mvn clean install
cd ../configserver && mvn clean install
cd ../gateway && mvn clean install
cd ../userservice && mvn clean install
cd ../activityservice && mvn clean install
cd ../aiservice && mvn clean install
```

### 3. Frontend Setup

```bash
cd fitness-app-frontend

# Install dependencies
npm install

# Create .env file for configuration
echo "VITE_API_URL=http://localhost:8080" > .env.local
```

---

## ▶️ Running the Application

### Start Microservices (in order)

**Terminal 1 - Eureka Service Discovery:**
```bash
cd eureka
mvn spring-boot:run
# Access at http://localhost:8761
```

**Terminal 2 - Config Server:**
```bash
cd configserver
mvn spring-boot:run
# Runs on port 8888
```

**Terminal 3 - API Gateway:**
```bash
cd gateway
mvn spring-boot:run
# Access at http://localhost:8080
```

**Terminal 4 - User Service:**
```bash
cd userservice
mvn spring-boot:run
# Runs on port 8081
```

**Terminal 5 - Activity Service:**
```bash
cd activityservice
mvn spring-boot:run
# Runs on port 8082
```

**Terminal 6 - AI Service:**
```bash
cd aiservice
mvn spring-boot:run
# Runs on port 8083
```

### Start Frontend

```bash
cd fitness-app-frontend
npm run dev
# Frontend runs on http://localhost:5173
```

---

## 🔌 API Services

### Gateway (Port 8080)
Main entry point for all client requests with OAuth2 protection.

```
Base URL: http://localhost:8080
```

### User Service (Port 8081)
Manages user authentication, profiles, and account settings.

**Endpoints:**
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login
- `GET /api/users/{id}` - Get user profile
- `PUT /api/users/{id}` - Update user profile

### Activity Service (Port 8082)
Handles fitness activity tracking and logging.

**Endpoints:**
- `POST /api/activities` - Log new activity
- `GET /api/activities/{userId}` - Get user activities
- `PUT /api/activities/{id}` - Update activity
- `DELETE /api/activities/{id}` - Delete activity

### AI Service (Port 8083)
Provides AI-powered fitness recommendations.

**Endpoints:**
- `POST /api/recommendations` - Get AI recommendations
- `GET /api/recommendations/{userId}` - Get user recommendations

---

## 🎨 Frontend

The React frontend is built with modern tools for optimal performance and developer experience.

### Key Technologies:
- **React 19** - Latest React with improved performance
- **Redux Toolkit** - Simplified state management
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS styling
- **DaisyUI** - Pre-built accessible components
- **Vite** - Lightning-fast build tool

### Running Development Server:
```bash
cd fitness-app-frontend
npm run dev
```

### Build for Production:
```bash
npm run build
npm run preview
```

---

## 💾 Database

### MySQL (User Service)
Stores user profiles, authentication data, and account information.

```sql
-- User Service Schema
CREATE DATABASE fitness_db;
USE fitness_db;

CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### MongoDB (Activity & AI Services)
Document-based storage for activities and recommendations.

```javascript
// Activity Collection
db.activities.createIndex({ userId: 1 });
db.activities.createIndex({ createdAt: -1 });

// Recommendations Collection
db.recommendations.createIndex({ userId: 1 });
```

---

## ⚙️ Configuration

### Environment Variables

Create `.env` files in respective service directories:

**Backend Services (.env):**
```
SPRING_DATASOURCE_URL=jdbc:mysql://localhost:3306/fitness_db
SPRING_DATASOURCE_USERNAME=root
SPRING_DATASOURCE_PASSWORD=your_password
SPRING_DATA_MONGODB_URI=mongodb://localhost:27017/fitness_ai
SPRING_RABBITMQ_HOST=localhost
SPRING_RABBITMQ_PORT=5672
EUREKA_CLIENT_SERVICEURL_DEFAULTZONE=http://localhost:8761/eureka/
```

**Frontend (.env.local):**
```
VITE_API_URL=http://localhost:8080
VITE_OAUTH_CLIENT_ID=your_client_id
VITE_OAUTH_REDIRECT_URI=http://localhost:5173/callback
```

---

## 📝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

---

## 📞 Support & Contact

For questions, issues, or suggestions, please:
- Open an issue on GitHub
- Contact the maintainers

---

## 📄 License

This project is currently unlicensed. Please contact the repository owner for licensing information.

---

## 🙌 Acknowledgments

- Spring Boot & Spring Cloud documentation
- React and Vite communities
- MongoDB and RabbitMQ documentation

---

**Last Updated:** April 28, 2026

Happy coding! 🚀
