"use client";

import Link from "next/link";

const menus = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Users", href: "/users" },
  { name: "Projects", href: "/projects" },
  { name: "Tasks", href: "/tasks" },
  { name: "Profile", href: "/profile" },
  { name: "Settings", href: "/settings" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white">
      <div className="p-6 text-xl font-bold">
        Project Manager
      </div>

      <nav className="flex flex-col gap-2 px-4">
        {menus.map((menu) => (
          <Link
            key={menu.href}
            href={menu.href}
            className="rounded-lg px-4 py-3 hover:bg-slate-700"
          >
            {menu.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}