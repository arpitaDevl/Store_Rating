import "./globals.css";
import SidebarLayout from "../components/SidebarLayout";

export const metadata = {
  title: "Dashboard App",
  description: "Simple Next.js Dashboard with Sidebar",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="h-screen bg-gray-100 font-sans">
        <SidebarLayout>{children}</SidebarLayout>
      </body>
    </html>
  );
}
