
import type { Metadata } from "next";
import "./globals.css";

import DashboardLayout from "./components/DashboardLayout";

export const metadata: Metadata = {
  title: "Employee Management System",
  description: "Employee Management Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">
      <body>
        <DashboardLayout>
          {children}
        </DashboardLayout>
      </body>
    </html>
  );
}
