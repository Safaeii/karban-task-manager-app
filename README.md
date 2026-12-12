
# Karban – Task Management App

A modern, responsive, and feature-rich task management application built with React, TypeScript, and Vite.

Karban helps users organize their daily activities, manage tasks, track goals, schedule reminders, explore daily images, and monitor their productivity through a clean and user-friendly interface.

## 🚀 Live Demo

[View Karban](https://safaeii.github.io/karban-task-manager-app/)

## 📸 Screenshots

### صفحه اصلی
![صفحه اصلی](public/images/Screenshots/landing.png)

### داشبورد
![داشبورد](public/images//Screenshots/dashboard.png)

### مدیریت وظایف
![مدیریت وظایف](public/images//Screenshots/tasks.png)

### تقویم
![تقویم](public/images//Screenshots/calendar.png)

### اهداف
![اهداف](public/images//Screenshots/goals.png)

### تصویر روز
![تصویر روز](public/images//Screenshots/daily-image.png)
## ✨ Features

### Task Management
- Create, edit, and delete tasks
- Organize tasks by categories and tags
- Set task priorities
- Track task status and progress
- Drag and drop task management

### Productivity Tools
- Dashboard with task statistics
- Calendar for managing scheduled activities
- Goal management and progress tracking
- Reminders for important activities
- Daily image gallery with automatic slider
- Image categories and favorites
- Image rating and comments

### User Experience
- Modern and responsive interface
- Dark and light themes
- Persian language and RTL layout
- Smooth animations and transitions
- Profile settings
- Responsive design for desktop, tablet, and mobile

### Data Storage
- Browser localStorage for local data persistence
- No external database required for local data
- User data remains in the current browser

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | UI development |
| TypeScript | Type safety |
| Vite | Development and build |
| Tailwind CSS | Styling |
| React Router | Routing |
| Framer Motion | Animations |
| dnd-kit | Drag and drop |
| Recharts | Data visualization |
| React Icons | Icons |
| localStorage | Local data persistence |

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
│   ├── calendar/
│   ├── goals/
│   ├── reminders/
│   ├── daily-image/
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

### 4. Start the development server

```bash
npm run dev
```

## 🏗️ Build

To create a production build:

```bash
npm run build
```

## 🌐 Deployment

Karban is deployed using GitHub Pages.

To deploy the latest version:

```bash
npm run deploy
```

## 💾 Data Storage

Karban uses browser localStorage to persist supported application data.

- No external database is required for local data.
- Data is stored in the current browser.
- Data does not automatically sync across devices or browsers.
- Clearing browser site data may permanently remove locally stored information.

## 👩‍💻 Author

**Elahe Safaeii**

Frontend Developer

- GitHub: [@Safaeii](https://github.com/Safaeii)

---

⭐ If you find this project useful, feel free to give it a star!
