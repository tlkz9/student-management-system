# Integrated Student Management System (Worksheets 4–7)

This is a consolidated CommonJS Express application using the `app.js` entry point. It includes the Student CRUD, Mongoose, Joi, JWT demo authentication, Helmet, rate limiting, NodeCache, compression, health check, and sample API tests. It also retains the earlier LMS sample book routes and basic EJS home page.

## Important setup required

The source code is prepared, but a real MongoDB Atlas database and private environment variables are required before it can run successfully. A ZIP cannot contain your private Atlas URI or JWT secret.

1. Extract this ZIP.
2. Open the extracted folder in VS Code.
3. Run `npm install`.
4. Copy `.env.example` to a new file named `.env`.
5. In `.env`, set `MONGO_URI` to the actual one-line MongoDB Atlas connection string for the `student_management` database.
6. Set `JWT_SECRET` to a long random secret (at least 32 characters). Keep `.env private.
7. Run `npm start`.
8. Open `http://localhost:3443/health` and expect HTTP 200.
9. Use `test.http` to generate a demo token, copy it into `@token`, and test the protected `/students` endpoints.

## Endpoints

- `GET /health` — public health check.
- `POST /auth/demo-token` — temporary worksheet demonstration token. It is not real login authentication. Disable/remove it or replace it with credential verification before public deployment.
- `GET /students` — protected; cached for 60 seconds.
- `POST /students` — protected; Joi validated; invalidates list cache.
- `GET /students/:id` — protected.
- `PUT /students/:id` — protected; Joi validated; invalidates list cache.
- `DELETE /students/:id` — protected; invalidates list cache.
- `/books` — original sample in-memory LMS book CRUD, protected with JWT and admin role.
- `/authors`, `/about`, `/contact` — retained LMS information routes.

## Notes

- Student records persist in MongoDB. Book sample records remain in memory, matching the earlier LMS example; they reset when the process restarts.
- The demonstration token route is for classroom testing only. Do not expose it as a production login endpoint.
- `node-cache` is in-process memory cache; each deployed instance has its own cache. A multi-instance production deployment would normally use a shared cache service.
- The app uses `app.js`, not `server.js`, so the start script is `node app.js`.
- Do not commit `.env`, database credentials, JWT secrets, `node_modules`, or real student information.
