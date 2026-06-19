<div align="center">

# 🏦 Banking Auth REST API

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=JSON%20web%20tokens&logoColor=white)](https://jwt.io/)
[![Security](https://img.shields.io/badge/Security-Hardened-red?style=for-the-badge)]()

> **A secure banking REST API with JWT authentication — featuring account management, transaction processing and role-based access control.**

</div>

---

## ✨ Features

- 🔐 **JWT Auth** — Secure login with token refresh strategy
- 💳 **Account Management** — Open, view, close bank accounts
- 💸 **Transactions** — Deposit, withdraw, transfer between accounts
- 👑 **Role-Based Access** — `admin` and `customer` roles
- 🛡️ **Security Hardened** — Rate limiting, input sanitisation, helmet headers
- 📝 **Audit Trail** — All transactions logged with timestamps

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| Node.js | Runtime |
| Express.js | REST framework |
| MongoDB + Mongoose | Persistence |
| JWT | Token authentication |
| bcrypt | Password hashing |
| Helmet | HTTP security headers |

## 🚀 Getting Started

```bash
git clone https://github.com/HiteshChugh-2006/Banking-Auth-REST-API.git
cd Banking-Auth-REST-API
npm install

echo "MONGO_URI=your_connection_string" >> .env
echo "JWT_SECRET=your_super_secret_key" >> .env
echo "PORT=3000" >> .env

npm start
```

## 📡 API Reference

### Auth Routes
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Register new user |
| `POST` | `/api/auth/login` | Login → get JWT |
| `POST` | `/api/auth/refresh` | Refresh access token |

### Banking Routes (🔒 Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/banking/accounts` | List my accounts |
| `POST` | `/api/banking/deposit` | Deposit funds |
| `POST` | `/api/banking/withdraw` | Withdraw funds |
| `POST` | `/api/banking/transfer` | Transfer to account |
| `GET` | `/api/banking/transactions` | Transaction history |

## 🔒 Security Measures

- ✅ Passwords hashed with bcrypt (salt rounds: 12)
- ✅ JWT tokens expire in 15 minutes
- ✅ Refresh token rotation
- ✅ Rate limiting: 100 req/15min per IP
- ✅ Helmet.js for secure HTTP headers

---

<div align="center">
Made with ❤️ by <a href="https://github.com/HiteshChugh-2006">Hitesh Chugh</a>
</div>