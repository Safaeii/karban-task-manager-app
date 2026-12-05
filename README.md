
# Karban – Task Management App

A modern and responsive task management application built with React, TypeScript, and Vite.

Karban helps users organize their daily tasks, manage categories and tags, track progress, and stay focused on their goals through a clean and user-friendly interface.

## 🚀 Live Demo

[View Karban](https://safaeii.github.io/karban-task-manager-app/)

## 📸 Screenshots

### Dashboard
![Dashboard](public/images/dashboard.png)

### Tasks
![Tasks](public/images/tasks.png)

### Statistics
![Statistics](public/images/statistics.png)

## ✨ Features

- Create, edit, and delete tasks
- Organize tasks by categories
- Manage tags for better organization
- Set task priorities
- Track task status and progress
- Dashboard with task statistics
- Drag and drop task management
- Edit profile information
- Responsive design for desktop, tablet, and mobile
- Persian language and RTL layout
- Local data storage using browser localStorage
- No registration or login required

## 🛠️ Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Framer Motion
- dnd-kit
- Recharts
- React Icons
- localStorage

## 📁 Project Structure

```text
src/
├── app/
│   └── router/
├── components/
│   ├── common/
│   └── ui/
├── features/
│   ├── auth/
│   ├── dashboard/
│   ├── tasks/
│   ├── categories/
│   ├── tags/
│   ├── settings/
│   ├── about/
│   └── landing/
├── layouts/
├── hooks/
├── lib/
└── types/
```

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Safaeii/karban-task-manager-app.git
```

### 2. Navigate to the project directory

```bash
cd karban-task-manager-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run the development server

```bash
npm run dev
```

## 🏗️ Build

To create a production build:

```bash
npm run build
```

## 🌐 Deployment

This project is deployed using GitHub Pages.

To deploy the latest version:

```bash
npm run deploy
```

## 💾 Data Storage

Karban uses browser localStorage to save tasks, categories, tags, and profile information.

- No backend or database is required.
- Data is stored locally in the current browser.
- Data does not sync across different devices or browsers.
- Clearing browser site data may permanently remove saved information.

## 👩‍💻 Author

**Elahe Safaeii**

Frontend Developer

- GitHub: [@Safaeii](https://github.com/Safaeii)

---

⭐ If you find this project useful, feel free to give it a star!
