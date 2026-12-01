
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function Sidebar({ isOpen, onClose }: SidebarProps) {

  // Submenu state
  const [peopleOpen, setPeopleOpen] = useState(true);

  // Current URL
  const pathname = usePathname();

  // Check active menu
  const isActive = (path: string) => pathname === path;

  // Common link styling
  const linkStyle = (path: string) =>
    `block px-4 py-3 rounded-lg text-sm transition ${
      isActive(path)
        ? "bg-purple-700 text-white"
        : "text-purple-100 hover:bg-purple-900"
    }`;

  return (
    <>
      {/* Mobile Background Overlay */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          w-64 min-h-screen
          bg-[#000] text-white
          flex flex-col p-5
          overflow-y-auto
          transition-transform duration-300 ease-in-out

          ${isOpen ? "translate-x-0" : "-translate-x-full"}

          lg:static lg:translate-x-0 lg:shrink-0
        `}
      >

        {/* Logo */}
        <div className="text-2xl font-bold mb-10">
          EmployeeHub
        </div>

        <nav className="flex-1 space-y-3">

          {/* Dashboard */}
          <Link
            href="/dashboard"
            onClick={onClose}
            className={linkStyle("/dashboard")}
          >
            ▦ Dashboard
          </Link>

          {/* People Management */}
          <div>

            <button
              type="button"
              onClick={() => setPeopleOpen(!peopleOpen)}
              className="w-full flex justify-between items-center px-4 py-3 text-sm text-purple-200 hover:bg-purple-900 rounded-lg"
            >
              <span>People Management</span>

              <span>
                {peopleOpen ? "−" : "+"}
              </span>
            </button>

            {/* Submenu */}
            {peopleOpen && (
              <div className="ml-4 mt-2 space-y-1">

                <Link
                  href="/employees"
                  onClick={onClose}
                  className={linkStyle("/employees")}
                >
                  Employees
                </Link>

                <Link
                  href="/employees/add"
                  onClick={onClose}
                  className={linkStyle("/employees/add")}
                >
                  Add Employee
                </Link>

                <Link
                  href="/departments"
                  onClick={onClose}
                  className={linkStyle("/departments")}
                >
                  Departments
                </Link>

              </div>
            )}

          </div>

          {/* Attendance */}
          <div className="pt-3">

            <p className="px-4 text-xs text-purple-300 mb-2">
              ATTENDANCE
            </p>

            <Link
              href="/attendance"
              onClick={onClose}
              className={linkStyle("/attendance")}
            >
              Attendance
            </Link>

            <Link
              href="/leave"
              onClick={onClose}
              className={linkStyle("/leave")}
            >
              Leave Management
            </Link>

          </div>

          {/* Reports */}
          <Link
            href="/reports"
            onClick={onClose}
            className={linkStyle("/reports")}
          >
            Reports
          </Link>

          {/* Settings */}
          <Link
            href="/settings"
            onClick={onClose}
            className={linkStyle("/settings")}
          >
            Settings
          </Link>

        </nav>

        {/* Sidebar Bottom */}
        <div className="border-t border-purple-800 pt-4 mt-6 text-xs text-purple-300">
          Employee Management System
        </div>

      </aside>
    </>
  );
}
