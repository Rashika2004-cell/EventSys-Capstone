# Event Management System

A full-stack role-based Event Management System built with ASP.NET Core 9 Web API, C#, Entity Framework Core, Microsoft SQL Server, and React (Vite). The platform supports JWT authentication, Role-Based Access Control (RBAC), event publishing, real-time seat capacity management, booking workflows, live reports, and CI/CD cloud deployment.

## Live Deployment & Repository Links
* GitHub Repository: https://github.com/Rashika2004-cell/EventSys-Capstone
* Frontend Live App (Vercel): https://event-sys-capstone.vercel.app
* Primary Backend API (Render): https://eventsys-capstone.onrender.com
* Backup Backend API (Azure App Service): https://eventsys-capstone-api-h6b0bkhbaghjb3ce.westus3-01.azurewebsites.net
* API Health / Events Endpoint: https://eventsys-capstone.onrender.com/api/event/getall

## Tech Stack
* Backend: ASP.NET Core 9 Web API, C#, Entity Framework Core, JWT Bearer Authentication
* Frontend: React 18, Vite, Axios, React Router, HTML5, CSS3, JavaScript
* Database: Microsoft SQL Server (Cloud Hosted)
* Cloud & DevOps: Vercel, Render, Microsoft Azure App Service, Git, GitHub, GitHub Actions CI/CD

## Key Features & Role-Based Access Control (RBAC)
1. Super Admin: Full system oversight, user and role management, event moderation, and platform-wide analytics/reports.
2. Event Organiser: Create, publish, update, and manage events with capacity controls and live booking/attendance reports.
3. Participant: Browse published events, check real-time seat availability, and book events with automatic capacity deduction.

## Project Structure
`text
Event-Management-System/
├── Event-Management-System-Backend/    # ASP.NET Core 9 Web API & EF Core
└── Event-Management-System-Frontend/   # React + Vite Client Application