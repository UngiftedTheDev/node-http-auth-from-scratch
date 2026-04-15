# Node HTTP Auth Backend (From Scratch)

## 🧠 Overview

This project is a custom backend system built using Node.js without external frameworks like Express.

It reconstructs core backend concepts from the ground up:

* HTTP request handling
* Routing system
* Middleware pipeline
* Authentication and authorization
* Security features

The goal is to deeply understand how backend systems work internally rather than relying on abstractions.

---

## 🚀 Features

* Custom HTTP framework (no Express)
* Middleware system with chaining
* Manual JSON request parsing
* User registration with validation and whitelisting
* Secure password hashing (crypto + salt)
* Login system with token generation
* Protected routes with auth middleware
* Rate limiting to prevent abuse

---

## 🔐 Authentication Flow

1. User registers → data validated + password hashed
2. User logs in → credentials verified
3. Server returns token
4. Client sends token in `Authorization` header
5. Middleware verifies token and grants access

---

## 🛡️ Security Considerations

* Input validation and sanitization
* Field whitelisting
* Password hashing with salt
* Token-based authentication
* Rate limiting for brute-force protection

---

## ⚙️ Example Usage

### Register

```http
POST /register
```

### Login

```http
POST /login
```

### Access Protected Route

```http
GET /userPage
Authorization: Bearer <token>
```

---

## 🧠 Key Learnings

* How HTTP servers handle requests internally
* How middleware pipelines work
* Difference between authentication and authorization
* How to securely store and verify passwords
* How stateless authentication works
* How to defend APIs against abuse

---

## ⚠️ Limitations

* In-memory rate limiting (not distributed)
* Custom token implementation (not full JWT spec)
* File-based storage (not production-ready)

---

## 🎯 Goal

This project focuses on **understanding backend fundamentals deeply**, not just using frameworks.

Future improvements may include:

* Database integration (PostgreSQL)
* Redis for rate limiting
* Full JWT implementation
* Role-based access control


## Day 1 — Custom HTTP Framework

Rebuilt a minimal HTTP framework from scratch to understand how backend systems operate internally.

### Features

* Raw HTTP server using Node.js
* Custom routing system (GET, POST)
* Middleware pipeline with `next()` control flow
* Manual request body parsing (stream-based)
* Custom response helpers (`res.send`, `res.json`)
* Centralized error handling (404, 500)


---

## Day 2 — Registration, Validation & Whitelisting

Implemented a secure user registration endpoint with proper data handling.

### Features

* `POST /register` endpoint
* Input validation (name, email, password)
* Field whitelisting to prevent unwanted data
* Email normalization (lowercasing)
* Structured error responses

### Key Concepts

* Input validation vs data normalization
* Whitelisting for security (preventing privilege injection)
* Separation of concerns (controller, service, utils)
* Building predictable and safe APIs

### Debug Note

While testing the registration flow, an issue was encountered where valid input still triggered validation errors.

This was traced to a mismatch between expected and actual request body structure during parsing.

This highlights an important backend principle:

* Always verify incoming data shape (`req.body`)
* Debug using logging before assuming logic errors

Further refinement of the parsing and validation pipeline will be addressed in subsequent updates.

## Day 3 — Password Hashing & User Storage

Implemented secure user storage and password protection, and fixed previous bug.

### Day 2 debugging
* It was caused by an early return in the whitelisting function

### Features

* Password hashing using Node.js crypto
* Salted hashing for improved security
* File-based user storage (JSON)
* Duplicate email prevention

### Key Concepts

* Why plain-text passwords are unsafe
* Importance of salting hashes
* Basic data persistence
* Preventing duplicate users

### Security Notes

* Passwords are never stored in plain text
* Each password is uniquely hashed with a salt
* Passwords are never returned in console.
* Only safe user data is returned in responses

## Day 4 — Login & Token Authentication

Implemented user login and token-based authentication.

### Features

* POST /login endpoint
* Password verification using hashing and salting
* Token generation for authenticated users
* Secure credential validation flow

### Key Concepts

* Authentication vs authorization
* Password verification using stored hash and salt
* Stateless authentication using tokens
* Token structure (header.payload.signature)

### Security Considerations

* Same error message used for invalid credentials to prevent information leaks
* Passwords are never exposed or returned
* Tokens are signed to prevent tampering

### ⚠️ Debug Note

During testing, an issue was encountered where valid login attempts returned "Invalid credentials".

This highlights an important backend principle:

* Always verify the full authentication pipeline (input → lookup → hashing → comparison)
* Bugs in auth systems are often due to data mismatch or hashing inconsistencies

This will be resolved in the next iteration while refining the authentication flow.

## Day 5 — Protected Routes & Authorization

Implemented route protection using token-based authentication.

### Features

* Auth middleware for verifying tokens
* Protected routes (e.g., GET /me)
* Token verification using signature matching
* Authorization via request headers

### Key Concepts

* Authentication vs authorization
* Middleware-based access control
* Stateless session handling with tokens
* Attaching user data to request object

### Security Notes

* Requests without valid tokens are rejected
* Tokens are verified before granting access
* User identity is derived from token payload

## Day 6 — Rate Limiting & Abuse Protection

Implemented request throttling to prevent abuse and brute-force attacks.

### Features

* Rate limiting middleware
* IP-based request tracking
* Configurable request window and limits
* 429 Too Many Requests response

### Key Concepts

* Request throttling
* Abuse prevention
* Tracking requests per IP
* Time window-based limiting

### Security Notes

* Protects login endpoint from brute-force attacks
* Prevents excessive API usage
* Ensures fair usage of server resources

### Limitations

* In-memory store (resets on restart)
* Not suitable for distributed systems (future improvement: Redis)



---

## 🎯 Goal

To build a fully functional authentication system including:

* Login & JWT authentication
* Protected routes
* Rate limiting
* Security hardening

All built on top of a custom HTTP framework.
