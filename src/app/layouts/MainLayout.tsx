
import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../../components/common/Sidebar";
import Header from "../../components/common/Header";

function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div
      dir="rtl"
      className="flex min-h-screen flex-col bg-[#102D3B] text-white transition-colors duration-300"
    >
      <Header
        onMenuClick={() => {
          setIsSidebarOpen((prev) => !prev);
        }}
      />

      <div className="grid min-w-0 flex-1 grid-cols-1 md:grid-cols-[256px_minmax(0,1fr)]">
        <Sidebar isOpen={isSidebarOpen} />

        <main className="min-w-0 w-full bg-[#102D3B] px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
          <div className="mx-auto w-full max-w-[1600px]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
