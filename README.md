
# Social Development Events Platform - Client

A modern and responsive web application that connects people with social development events and encourages community participation.

## Live Website

https://social-development-events-client-steel.vercel.app

## Backend Repository

https://github.com/MahabubMabba/social-development-events-server

## Features

- User Registration and Login
- Google Authentication
- Browse Upcoming Events
- View Event Details
- Create Social Development Events
- Manage Created Events
- Join Community Events
- Edit and Delete Events
- Protected Routes
- Responsive Design
- Toast Notifications

## Technologies Used

- Next.js
- JavaScript
- React
- Tailwind CSS
- Better Auth
- React Toastify

## Project Structure

```text
src/
├── app/
│   ├── login/
│   ├── register/
│   ├── create-event/
│   ├── manage-events/
│   ├── joined-events/
│   └── upcoming-events/
├── components/
└── lib/
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/MahabubMabba/social-development-events-client.git
```

### 2. Navigate to the Project

```bash
cd social-development-events-client
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory.

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Replace the URL with your backend URL when using the deployed server.

### 5. Run the Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Deployment

The frontend is deployed using Vercel.

## Developer

Mahabub Hasan

GitHub: https://github.com/MahabubMabba
