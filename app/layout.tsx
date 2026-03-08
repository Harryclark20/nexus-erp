import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";

export const metadata: Metadata = {
  title: "NexusERP — Enterprise Resource Planning",
  description: "Modern, intuitive ERP platform for managing your entire business — inventory, finance, HR, sales, and more.",
  keywords: "ERP, enterprise resource planning, inventory management, finance, HR, sales",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <div className="app-layout">
          <Sidebar />
          <div style={{ flex: 1, marginLeft: "var(--sidebar-width)", paddingTop: "var(--topbar-height)" }}>
            <Topbar />
            <main>
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
