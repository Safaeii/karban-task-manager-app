import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import Footer from "../../components/Footer";
import Header from "../../components/common/Header";

import DashboardPage from "../../features/dashboard/pages/DashboardPage";

import RegisterPage from "../../features/auth/pages/RegisterPage";
import LoginPage from "../../features/auth/pages/LoginPage";
import ProtectedRoute from "../../features/auth/components/ProtectedRoute";

import LandingPage from "../../features/landing/pages/LandingPage";
import AboutPage from "../../features/about/pages/AboutPage";
import DailyImagePage from "../../features/daily-image/pages/DailyImagePage";

import TasksPage from "../../features/tasks/pages/TasksPage";
import CalendarPage from "../../features/calendar/pages/CalendarPage";
import GoalsPage from "../../features/goals/pages/GoalsPage";
import RemindersPage from "../../features/reminders/pages/RemindersPage";
import ReportsPage from "../../features/reports/pages/ReportsPage";

import CategoriesPage from "../../features/categories/pages/CategoriesPage";
import TagsPage from "../../features/tags/pages/TagsPage";
import SettingsPage from "../../features/settings/pages/SettingsPage";

// ساختار مشترک صفحات محافظت‌شده
const protectedPage = (element: React.ReactNode) => ({
  element: (
    <ProtectedRoute>
      <MainLayout />
    </ProtectedRoute>
  ),
  children: [
    {
      index: true,
      element,
    },
  ],
});

const router = createBrowserRouter(
  [
    // صفحات عمومی
    {
      path: "/",
      element: (
        <>
          <Header />
          <LandingPage />
          <Footer />
        </>
      ),
    },
    {
      path: "/about",
      element: (
        <>
          <Header />
          <AboutPage />
          <Footer />
        </>
      ),
    },
    {
      path: "/daily-image",
      element: (
        <>
          <Header />
          <DailyImagePage />
          <Footer />
        </>
      ),
    },
    {
      path: "/register",
      element: (
        <>
          <Header />
          <RegisterPage />
          <Footer />
        </>
      ),
    },
    {
      path: "/login",
      element: (
        <>
          <Header />
          <LoginPage />
          <Footer />
        </>
      ),
    },

    // صفحات خصوصی
    {
      path: "/dashboard",
      ...protectedPage(<DashboardPage />),
    },
    {
      path: "/tasks",
      ...protectedPage(<TasksPage />),
    },
    {
      path: "/calendar",
      ...protectedPage(<CalendarPage />),
    },
    {
      path: "/goals",
      ...protectedPage(<GoalsPage />),
    },
    {
      path: "/reminders",
      ...protectedPage(<RemindersPage />),
    },
    {
      path: "/reports",
      ...protectedPage(<ReportsPage />),
    },
    {
      path: "/categories",
      ...protectedPage(<CategoriesPage />),
    },
    {
      path: "/tags",
      ...protectedPage(<TagsPage />),
    },
    {
      path: "/settings",
      ...protectedPage(<SettingsPage />),
    },
  ],
  {
    basename: "/karban-task-manager-app",
  }
);

export default router;