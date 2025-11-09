# Votely API Backend (NestJS + TypeORM + Neon)

This repository hosts the official backend API for Votely, built using NestJS (a TypeScript-based framework) and utilizing TypeORM for interaction with the Neon (Postgres) database.

The API is responsible for all critical business logic, including user authentication validation, enforcing voting rules (e.g., limits, eligibility, self-voting blocks), and managing persistent data storage.

---

## 🚀 Setup & Configuration

Before running the application, you must configure the following **environment variables** in a `.env` file at the root of the project.

| Variable Name | Purpose | Example | 
| ----- | ----- | ----- | 
| `PORT` | The port the NestJS application will listen on. | `3000` | 
| `DATABASE_URL` | The complete connection string for your Neon Postgres database. | `postgresql://user:pass@endpoint.neon.tech/db?ssl=true` | 
| `FIREBASE_PROJECT_ID` | Your Firebase Project ID, used by the Admin SDK for token validation. | `votely-prod-12345` | 
| `FIREBASE_PRIVATE_KEY` | The private key content from your Firebase Service Account JSON (must be kept secure). | `-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n` | 
| `FIREBASE_CLIENT_EMAIL` | The client email from your Firebase Service Account. | `firebase-admin@project-id.iam.gserviceaccount.com` | 
| `JWT_SECRET` | A secret key used for signing internal JWTs, if applicable. | `A_VERY_STRONG_RANDOM_SECRET` | 

---

## 📋 API Endpoints Summary

All endpoints are secured using a **JWT Bearer Token** derived from the user's Firebase ID Token, which is validated by a `JwtAuthGuard`. The user's identity (`userId`) is extracted from the token payload.

| Feature | HTTP Method | Path | Description | Access | 
| ----- | ----- | ----- | ----- | ----- | 
| **Polls** | `POST` | `/polls` | Create a new poll with voting rules (`max_votes_per_user`, `allow_self_vote`, **`restricted_to_group`**). | **Admin** | 
|  | `GET` | `/polls` | Retrieve a list of all active or recently closed polls for the user's organization. | Authenticated | 
|  | `GET` | `/polls/:pollId` | Retrieve details and candidates for a specific poll. | Authenticated | 
|  | `PATCH` | `/polls/:pollId/status` | Change the poll status (e.g., 'open' to 'closed'). | **Admin** | 
| **Candidates** | `POST` | `/polls/:pollId/candidates` | Submit a new candidate (nomination) for the specified poll. | Authenticated | 
|  | `PATCH` | `/polls/:pollId/candidates/:candidateId/message` | Update the descriptive message/pitch for an existing nomination. | **Nominator only** | 
| **Votes** | `POST` | `/polls/:pollId/votes` | Cast a vote for a candidate. Server enforces `max_votes_per_user` and group eligibility rules. | Authenticated | 
| **Poll Groups** | `POST` | `/polls/:pollId/groups` | Create a new voter eligibility group for a restricted poll. | **Admin** | 
|  | `POST` | `/polls/:pollId/groups/:groupId/members` | Add a specific user (`userId`) to an existing poll group, granting them eligibility. | **Admin** | 
|  | `GET` | `/polls/:pollId/groups` | List all poll groups associated with a poll. | **Admin** | 

---

## 🛠️ Migrations and Database Management

The application uses TypeORM migrations to manage the schema evolution in the Neon database.

1. **Generate a Migration:**

   ```bash
   npx typeorm migration:create ./src/migration/MigrationName