# EventSys - Event Management System (Capstone Project)

A full-stack role-based Event Management System built with ASP.NET Core 9 Web API, React (Vite), and MS SQL Server, featuring JWT authentication, capacity-controlled event booking, live reporting, and CI/CD automation.

## Live Deployment Links
* Frontend (Vercel): https://event-sys-capstone.vercel.app
* Backend API (Render): https://eventsys-capstone.onrender.com
* API Health / Events Endpoint: https://eventsys-capstone.onrender.com/api/event/getall

## Tech Stack
* Backend: ASP.NET Core 9 Web API, Entity Framework Core, JWT Bearer Authentication
* Frontend: React 18, Vite, Axios, React Router
* Database: Microsoft SQL Server (Cloud Hosted)
* DevOps & Cloud: GitHub Actions CI/CD, Vercel, Render, Microsoft Azure App Service

## Key Features & Role-Based Access Control (RBAC)
1. Super Admin: Full system oversight, user role management, event moderation, and platform-wide reports.
2. Event Organiser: Create, publish, update, and manage events with capacity limits and attendance/booking reports.
3. Participant: Browse published events, view real-time seat availability, and book events with automatic capacity deduction.

## Local Setup Instructions
### Backend
1. Navigate to Event-Management-System/Event-Management-System-Backend
2. Update DefaultConnection in appsettings.json
3. Run dotnet restore && dotnet run

### Frontend
1. Navigate to Event-Management-System/Event-Management-System-Frontend
2. Run npm install && npm run dev