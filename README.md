<div align="center">

# 🚀 Adaptive UI SDK

### *Building the Future of Dynamic User Interfaces*

[![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)](https://nestjs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![Swagger](https://img.shields.io/badge/Swagger-85EA2D?style=for-the-badge&logo=swagger&logoColor=black)](https://swagger.io/)

**A revolutionary SDK that will change how developers build adaptive user interfaces.**

*Crafted with ❤️ by [Kaaboura (Sayari Mohamed Amin)](https://github.com/kaaboura)*

---

[✨ Features](#-features) • [🎯 Quick Start](#-quick-start) • [📚 Documentation](#-documentation) • [🔧 API Reference](#-api-reference) • [🤝 Contributing](#-contributing)

</div>

---

## 🌟 What is Adaptive UI SDK?

Adaptive UI SDK is a **next-generation platform** that empowers developers to create dynamic, intelligent user interfaces that adapt to user behavior, context, and preferences in real-time. This is the backend powerhouse that will revolutionize how applications interact with their users.

> **🎭 Currently in Development** - This SDK is being crafted with precision and passion. Something amazing is coming. Stay tuned!

### 💡 Vision

Imagine a world where UIs are not static, but **living entities** that learn and evolve. Where interfaces adapt seamlessly to user needs, creating personalized experiences at scale. That's what we're building.

---

## ✨ Features

### 🔐 **Enterprise-Grade Authentication**
- 🛡️ JWT-based authentication with bcrypt password hashing
- 🔑 Secure user management with email/password
- 👤 User profiles and session management
- 🚦 Role-based access control ready

### 🎯 **Application Management**
- 📱 Create and manage unlimited applications
- 🌍 Multi-environment support (Development, Staging, Production)
- 📊 Real-time application statistics and analytics
- 🗑️ Safe deletion with cascade operations

### 🔑 **Smart API Key System**
- ⚡ **Automatic API key generation** on app creation
- 🔒 SHA-256 hashing for maximum security
- 🔄 Generate multiple keys per application
- ⏰ Track last usage timestamps
- ❌ Instant key revocation
- 🎯 Cryptographically secure key generation

### 📖 **Developer Experience**
- 🎨 **Interactive Swagger UI** for instant API testing
- 📝 Comprehensive API documentation
- 🚀 REST Client ready HTTP examples
- 🔍 TypeScript-first with full type safety
- 🏗️ Clean architecture and SOLID principles

### 🛠️ **Production Ready**
- ⚡ Optimized database queries with proper indexing
- 🔄 Async/await throughout for performance
- 🐛 Comprehensive error handling
- ✅ Input validation with class-validator
- 🔐 Security best practices implemented
- 📦 Docker-ready (coming soon)

---

## 🎯 Quick Start

### Prerequisites

```bash
- Node.js >= 18.x
- npm or yarn
- MongoDB Atlas account (or local MongoDB)
```

### Installation

```bash
# Clone the repository
git clone https://github.com/kaaboura/adaptive-ui-sdk.git
cd adaptive-ui-sdk

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
# Edit .env with your MongoDB connection string and JWT secret

# Generate Prisma Client
npx prisma generate

# Sync database schema
npx prisma db push

# Start development server
npm run start:dev
```

### 🎉 You're Ready!

Open your browser and navigate to:
- **API**: http://localhost:3000
- **Swagger Docs**: http://localhost:3000/api

---

## 📚 Documentation

### 🏗️ Architecture

```
src/
├── auth/              # Authentication & JWT strategies
│   ├── decorators/    # Custom decorators (@CurrentUser, @Public)
│   ├── dto/           # Data Transfer Objects
│   ├── guards/        # Auth guards (JWT, API Key)
│   └── strategies/    # Passport strategies
├── users/             # User management
├── applications/      # Application CRUD operations
├── api-keys/          # API key lifecycle management
└── common/            # Shared utilities & services
    ├── prisma/        # Database service
    └── utils/         # Crypto utilities
```

### 🔄 Workflow

```mermaid
graph LR
    A[Sign Up] --> B[Get JWT Token]
    B --> C[Create Application]
    C --> D[Auto-Generate API Key]
    D --> E[Use API Key in SDK]
    E --> F[Build Adaptive UI]
```

---

## 🔧 API Reference

### 🔐 Authentication

```http
POST /auth/signup
POST /auth/signin
```

### 👤 Users

```http
GET /users/me
GET /users
```

### 📱 Applications

```http
POST   /applications          # Auto-generates API key!
GET    /applications
GET    /applications/stats
GET    /applications/:id
PATCH  /applications/:id
DELETE /applications/:id
```

### 🔑 API Keys

```http
POST   /api-keys/application/:id    # Generate additional keys
GET    /api-keys/application/:id    # List all keys
DELETE /api-keys/:id/revoke         # Revoke key
```

> 📖 **Full API Documentation**: Check `api-test.http` for complete examples with all endpoints!

---

## 🚀 Usage Examples

### Creating Your First Application

```typescript
// 1. Sign up and get your JWT token
const { accessToken } = await fetch('/auth/signup', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'developer@example.com',
    password: 'SecurePass123',
    name: 'Amazing Developer'
  })
}).then(r => r.json());

// 2. Create an application (API key generated automatically!)
const application = await fetch('/applications', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${accessToken}`
  },
  body: JSON.stringify({
    name: 'My Adaptive UI App',
    description: 'Revolutionary adaptive interface',
    environment: 'prod'
  })
}).then(r => r.json());

// 3. Your API key is ready! (save it, it's only shown once)
const apiKey = application.apiKeys[0].key;
console.log('🔑 Your API Key:', apiKey);

// 4. Use it in your application
// Coming soon: Adaptive UI magic! ✨
```

---

## 🔒 Security Features

- ✅ **Password Security**: Bcrypt with 10 salt rounds
- ✅ **API Key Hashing**: SHA-256 before storage
- ✅ **Timing-Safe Comparison**: Prevents timing attacks
- ✅ **JWT Tokens**: Configurable expiration (default: 24h)
- ✅ **Unique Constraints**: Database-level security
- ✅ **User Isolation**: Users can only access their own resources
- ✅ **Input Validation**: class-validator on all DTOs
- ✅ **CORS Configuration**: Customizable origins

---

## 📊 Technology Stack

| Technology | Purpose | Why? |
|------------|---------|------|
| **NestJS** | Framework | Enterprise-grade architecture & DI |
| **TypeScript** | Language | Type safety & developer experience |
| **Prisma** | ORM | Type-safe database access |
| **MongoDB** | Database | Flexible schema & scalability |
| **JWT** | Auth | Stateless authentication |
| **Bcrypt** | Security | Industry-standard hashing |
| **Swagger** | Docs | Interactive API documentation |
| **Class Validator** | Validation | Declarative validation rules |

---

## 🎨 Interactive API Testing

Visit the Swagger UI at `http://localhost:3000/api` for:

- 🧪 Test all endpoints directly in your browser
- 🔓 JWT authentication with "Authorize" button
- 📋 Copy-paste ready request examples
- ✅ Validate responses in real-time
- 📚 Complete schema documentation

![Swagger UI Preview](https://img.shields.io/badge/Swagger-Interactive_Testing-85EA2D?style=for-the-badge)

---

## 🗂️ Database Schema

```prisma
model User {
  id           String        @id @default(auto())
  email        String        @unique
  passwordHash String
  name         String?
  applications Application[]
}

model Application {
  id          String   @id @default(auto())
  userId      String
  name        String
  description String?
  environment String   @default("prod")
  apiKeys     ApiKey[]
  user        User     @relation(...)
}

model ApiKey {
  id            String      @id @default(auto())
  applicationId String
  keyHash       String      @unique
  status        String      @default("active")
  lastUsedAt    DateTime?
  revokedAt     DateTime?
  application   Application @relation(...)
}
```

---

## 🚦 Environment Variables

```env
# Database
DATABASE_URL="mongodb+srv://..."

# JWT Configuration
JWT_SECRET="your-super-secret-key-min-32-chars"
JWT_EXPIRATION="24h"

# Server
PORT=3000
CORS_ORIGIN="*"
```

---

## 📈 Roadmap

### Phase 1: Foundation ✅
- [x] Authentication system
- [x] Application management
- [x] API key generation
- [x] Swagger documentation

### Phase 2: SDK Core 🚧 (In Progress)
- [ ] Component registry system
- [ ] Real-time UI adaptation engine
- [ ] Analytics and telemetry
- [ ] Webhook support

### Phase 3: Intelligence 🔮 (Coming Soon)
- [ ] ML-based UI optimization
- [ ] A/B testing framework
- [ ] Personalization engine
- [ ] Predictive UI rendering

### Phase 4: Ecosystem 🌍 (Future)
- [ ] React SDK
- [ ] Vue SDK
- [ ] Angular SDK
- [ ] Mobile SDKs (React Native, Flutter)
- [ ] Component marketplace

---

## 🤝 Contributing

We welcome contributions! This is an open-source project built with love.

```bash
# Fork the repo
# Create your feature branch
git checkout -b feature/amazing-feature

# Commit your changes
git commit -m 'Add some amazing feature'

# Push to the branch
git push origin feature/amazing-feature

# Open a Pull Request
```

### Development Guidelines

- 📝 Follow TypeScript best practices
- ✅ Write tests for new features
- 📚 Update documentation
- 🎨 Follow the existing code style
- 🔒 Security first mindset

---

## 📞 Support & Community

- 📧 **Email**: contact@kaaboura.dev
- 🐛 **Issues**: [GitHub Issues](https://github.com/kaaboura/adaptive-ui-sdk/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/kaaboura/adaptive-ui-sdk/discussions)
- 🐦 **Twitter**: [@kaaboura](https://twitter.com/kaaboura)

---

## 📄 License

This project is currently under development. License will be announced soon.

---

## 🙏 Acknowledgments

Built with modern technologies and inspired by the need for intelligent, adaptive user interfaces.

Special thanks to:
- The NestJS team for an amazing framework
- The Prisma team for type-safe database access
- The open-source community for continuous inspiration

---

## ⭐ Star History

If you find this project interesting, please consider giving it a star! It helps us know we're building something valuable.

---

<div align="center">

### 🎯 The future of UI is adaptive. The future is here.

Made with 💖 and ☕ by **Kaaboura (Sayari Mohamed Amin)**

**🌟 Star this repo if you believe in the vision!**

[![GitHub Stars](https://img.shields.io/github/stars/kaaboura/adaptive-ui-sdk?style=social)](https://github.com/kaaboura/adaptive-ui-sdk)
[![GitHub Followers](https://img.shields.io/github/followers/kaaboura?style=social)](https://github.com/kaaboura)

---

**Status**: 🚧 In Active Development | **Version**: 0.0.1 Alpha | **Year**: 2026

*Something amazing is being built. Watch this space.* ✨

</div>
