# E-Learning

E-Learning is a backend application for managing schools, grades, users, books, resources, assignments, announcements, and notifications. It provides REST APIs for administrators, teachers, and students.

## Features

- User authentication and role-based authorization
- Admin, teacher, and student management
- School, grade, and school-grade relationships
- Books, categories, and grade assignments
- Learning resources and downloadable files
- Student assignments and announcements
- Email and push notifications
- Stripe payment integration
- DigitalOcean Spaces file storage
- Redis and BullMQ background workers
- Bull Board queue dashboard

## Technology Stack

- Node.js
- TypeScript
- Express
- Prisma
- MongoDB
- Redis
- BullMQ
- JWT
- Stripe
- Firebase Admin
- Nodemailer
- DigitalOcean Spaces

## API Routes

The API is served under `/api/v1`.

| Module | Base route |
| --- | --- |
| Authentication | `/api/v1/auth` |
| Users | `/api/v1/users` |
| Schools | `/api/v1/school` |
| Grades | `/api/v1/grade` |
| Books | `/api/v1/book` |
| Resources | `/api/v1/resource` |
| Assignments | `/api/v1/assignment` |
| Announcements | `/api/v1/announcement` |
| Teacher grades | `/api/v1/teacher` |
| Student grades | `/api/v1/student` |
| Notifications | `/api/v1/notifications` |

Additional routes include the health root route `/`, uploaded files under `/uploads`, public assets under `/public`, the queue dashboard at `/admin/queues`, account deletion, data deletion, and privacy policy pages.

## Prerequisites

- Node.js 20 or newer
- npm or Bun
- MongoDB
- Redis
- DigitalOcean Spaces credentials, or another compatible S3 storage setup
- Email service credentials
- Firebase service-account credentials for push notifications
- Stripe credentials, if payment features are used

## Installation

1. Clone the repository and enter the project directory:

```bash
git clone <repository-url>
cd "E Learning"
```

2. Install dependencies:

```bash
npm install
```

This runs `prisma generate` automatically.

3. Create the local environment file:

```bash
cp .env.example .env
```

4. Update `.env` with your own database and service credentials.

5. Start Redis locally or configure `REDIS_HOST`, `REDIS_PORT`, and `REDIS_PASSWORD`.

## Environment Variables

See [`.env.example`](.env.example) for the complete variable list.

Required for a basic local setup:

- `DATABASE_URL`
- `PORT`
- `BACKEND_BASE_URL`
- `JWT_SECRET`
- `GEN_SALT`
- `EXPIRES_IN`
- `SUPER_ADMIN_PASSWORD`
- `BCRYPT_SALT_ROUNDS`

Optional integrations:

- Redis: `REDIS_HOST`, `REDIS_PORT`, `REDIS_PASSWORD`
- Email: `EMAIL`, `APP_PASS`
- Firebase Admin: `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`
- DigitalOcean Spaces: `DO_SPACE_ENDPOINT`, `DO_SPACE_ACCESS_KEY`, `DO_SPACE_SECRET_KEY`, `DO_SPACE_BUCKET`
- JWT refresh/reset tokens: `REFRESH_TOKEN_SECRET`, `REFRESH_TOKEN_EXPIRES_IN`, `RESET_PASS_TOKEN`, `RESET_PASS_TOKEN_EXPIRES_IN`, `RESET_PASS_LINK`
- Stripe: `STRIPE_SK`, `STRIPE_WEBHOOK_SECRET`

Never commit `.env`, private keys, passwords, access keys, or real credentials.

## Running the Project

Development mode starts the API and all background workers:

```bash
npm run dev
```

Build the TypeScript project:

```bash
npm run build
```

Start the compiled application:

```bash
npm start
```

The API listens on `http://localhost:5555` by default when `PORT=5555`.

## Background Workers

The development command runs these workers alongside the API:

- Email worker
- User worker
- Notification worker

The queue dashboard is available at `/admin/queues`.

## Prisma

Generate the Prisma client:

```bash
npx prisma generate
```

Validate the Prisma schema:

```bash
npx prisma validate
```

The database provider is MongoDB and the schema is located at [`prisma/schema.prisma`](prisma/schema.prisma).

## Production

Build the project, then run the server and worker processes with your preferred process manager:

```bash
npm run build
pm2 start ecosystem.config.js
```

Set `NODE_ENV=production` and configure production environment variables before deployment.

## Security

- Rotate credentials that may have been committed to source control.
- Use strong, unique JWT and super-admin secrets.
- Store production secrets in a managed environment or secret manager.
- Restrict queue dashboard access before deployment.
- Keep Firebase private keys and service-account credentials out of version control.
