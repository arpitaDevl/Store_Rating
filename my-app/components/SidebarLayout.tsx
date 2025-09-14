"use client";

import { usePathname } from "next/navigation";

export default function SidebarLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Routes without sidebar
  const noSidebarRoutes = ["/login", "/register", "/", "/stores", "/ratings"];
  const hideSidebar = noSidebarRoutes.includes(pathname);

  if (hideSidebar) {
    return (
      <main className="flex h-full items-center justify-center p-6 w-full">
        {children}
      </main>
    );
  }

  return (
    <div className="flex h-full w-full">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg p-6 flex flex-col">
        <h1 className="text-2xl font-bold mb-6">My Dashboard</h1>
        <nav className="flex flex-col gap-4">
          <a href="/dashboard" className="hover:bg-blue-100 px-3 py-2 rounded">🏠 Dashboard</a>
          <a href="/dashboard/form" className="hover:bg-blue-100 px-3 py-2 rounded">📝 Form</a>
          <a href="/dashboard/list" className="hover:bg-blue-100 px-3 py-2 rounded">📋 Ratings</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">{children}</main>
    </div>
  );
}
