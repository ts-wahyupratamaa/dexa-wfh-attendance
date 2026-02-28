<div align="center">

<h1>Dexa Group Fullstack Skill Test</h1>
<h3>WFH Attendance & Employee Monitoring System</h3>

<p>
  <img alt="Backend" src="https://img.shields.io/badge/Backend-NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" />
  <img alt="Frontend" src="https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react&logoColor=0b0f13" />
  <img alt="Database" src="https://img.shields.io/badge/Database-PostgreSQL-336791?style=for-the-badge&logo=postgresql&logoColor=white" />
  <img alt="ORM" src="https://img.shields.io/badge/ORM-Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white" />
</p>

<p>
  Technical assessment project for Dexa Group: role-based WFH attendance with photo proof, employee master management, and attendance monitoring.
</p>

</div>

<hr />

<div>

## Objective Coverage

<table>
  <thead>
    <tr>
      <th>Requirement</th>
      <th>Status</th>
      <th>Notes</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Backend with NestJS + TS</td>
      <td>✅ Done</td>
      <td>Domain split: <code>auth</code>, <code>employees</code>, <code>attendance</code></td>
    </tr>
    <tr>
      <td>Database structure + connection</td>
      <td>✅ Done</td>
      <td>Prisma schema with relational models</td>
    </tr>
    <tr>
      <td>CRUD API</td>
      <td>✅ Done</td>
      <td>Employee management + attendance operations</td>
    </tr>
    <tr>
      <td>Microservices concept (backend)</td>
      <td>✅ Done</td>
      <td>HTTP gateway + TCP message handlers (<code>@MessagePattern</code>)</td>
    </tr>
    <tr>
      <td>Frontend React screens + API calls + custom components</td>
      <td>✅ Done</td>
      <td>Feature-based + reusable atomic components</td>
    </tr>
  </tbody>
</table>

</div>

<hr />

<div>

## UI Preview

<p><strong>1) Tampilan Awal</strong></p>
<img src="./frontend/public/tmpilan%20awal.png" alt="Tampilan Awal" width="100%" />

<p><strong>2) Halaman Login</strong></p>
<img src="./frontend/public/login.png" alt="Halaman Login" width="100%" />

<p><strong>3) Halaman Dashboard</strong></p>
<img src="./frontend/public/dashboard.png" alt="Halaman Dashboard" width="100%" />

</div>

<hr />

<div>

## Product Scope

### 1) WFH Attendance App (Employee)
- Login using account provided by HR Admin
- Check-in with timestamp + photo upload + optional note
- Check-out with timestamp + photo upload + optional note
- Personal attendance history

### 2) Employee Monitoring App (HR Admin)
- Employee master data management (create/list/update/delete)
- Attendance monitoring with filters (date, employee, department)
- Open attendance photo detail per record

</div>

<hr />

<div>

## Architecture Overview

```txt
Frontend (React)
  -> HTTP REST
Backend API Gateway (Nest controllers)
  -> TCP message patterns
Backend Domain Message Handlers (Auth/Employees/Attendance)
  -> Prisma
PostgreSQL
```

### Backend style
- Modular domain design
- Microservice concept using Nest TCP transport
- Single codebase for assessment scope

</div>

<hr />

<div>

## Folder Map

### Root
```txt
dexa-group/
  backend/
  frontend/
  docker-compose.yaml
  README.MD
```

### Backend
```txt
backend/
  prisma/
    schema.prisma
    migrations/
    seed.cjs
  src/
    auth/
      auth.controller.ts
      auth.message.controller.ts
      auth.service.ts
      dto/
    employees/
      employees.controller.ts
      employees.message.controller.ts
      employees.service.ts
      dto/
    attendance/
      attendance.controller.ts
      attendance.message.controller.ts
      attendance.service.ts
      dto/
    common/
      auth/
      filters/
      interceptors/
      microservice/
        client.config.ts
        client.tokens.ts
        patterns.ts
    prisma/
      prisma.module.ts
      prisma.service.ts
    app.module.ts
    main.ts
```

### Frontend
```txt
frontend/src/
  App.tsx
  main.tsx
  assets/
  components/ui/                  # atoms/molecules/layout reusable UI
  entities/workforce/model/       # workforce domain schema & types
  features/
    auth/
      api/
      model/
      router/
      session/
      ui/
      page/
    dashboard/
      api/
      hooks/
      lib/
      model/
      types/
      ui/atoms|molecules|organisms/
      page/
    home/
      icon/
      model/
      page/
      ui/
  lib/                            # http, parser, utility
  types/
```

</div>

<hr />

<div>

## Core Data Model (Prisma)

- **User**: credential login + role (`EMPLOYEE`, `HR_ADMIN`)
- **Employee**: profile, status, department, relation to attendance
- **Attendance**: date, check-in/out time, photo URLs, notes

Provider currently configured: **PostgreSQL**

</div>

<hr />

<div>

## Main API Endpoints

### Auth
- `POST /auth/login`

### Employees (HR Admin)
- `GET /employees`
- `POST /employees`
- `GET /employees/:id`
- `PUT /employees/:id`
- `DELETE /employees/:id`

### Attendance
- Employee:
  - `POST /attendances/check-in`
  - `POST /attendances/check-out`
  - `GET /attendances/me`
- HR Admin:
  - `GET /attendances`
  - `GET /attendances/:id`

</div>

<hr />

<div>

## Environment Variables

### Backend (`backend/.env`)
Reference template: `backend/.env.example`

- `DATABASE_URL`
- `JWT_SECRET`
- `JWT_EXPIRES_IN_SECONDS`
- `BCRYPT_SALT_ROUNDS`
- `CORS_ORIGIN`
- `UPLOAD_DIR`
- `MS_HOST`
- `AUTH_MS_PORT`
- `EMPLOYEE_MS_PORT`
- `ATTENDANCE_MS_PORT`
- `HR_ADMIN_DEFAULT_EMAIL`
- `HR_ADMIN_DEFAULT_PASSWORD`
- `DEFAULT_EMPLOYEE_PASSWORD`

### Frontend (`frontend/.env`)
- `VITE_API_URL=http://localhost:3000`
- `VITE_DEFAULT_LOGIN_EMAIL=hr.admin@company.local`
- `VITE_DEFAULT_LOGIN_PASSWORD=ChangeMe123!`

</div>

<hr />

<div>

## Local Run Guide

### 1) Start PostgreSQL (Docker)
```bash
docker compose up -d
```

### 2) Backend
```bash
cd backend
npm install
npx prisma generate
npx prisma migrate deploy
npm run db:seed
npm run start:dev
```

### 3) Frontend
```bash
cd frontend
npm install
npm run dev
```

- Backend: `http://localhost:3000`
- Frontend: `http://localhost:5173`

</div>

<hr />

<div>

## Reviewer Quick Test Flow

1. Login as HR Admin
2. Add new employee in dashboard
3. Login as employee account
4. Submit check-in/check-out with photo
5. Login back as HR Admin
6. Open monitoring table and photo detail page

</div>

<hr />

<div>

## Demo Credentials
- Email: `hr.admin@company.local`
- Password: `ChangeMe123!`

</div>

<hr />

<div>

## Notes
- App is assessment-focused and kept practical/readable.
- Backend already uses microservice concept in scope-friendly way (gateway + message handlers).
- Node warning may appear in frontend build (`20.19+` recommended), but project runs/builds in current setup.

</div>
