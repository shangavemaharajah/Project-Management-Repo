"use client";

import UserMenu from "./UserMenu";

const user = {
  id: "1",
  name: "System Administrator",
  email: "admin@company.com",
  role: "ADMIN",
};

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-white px-6">

      <div>
        <h1 className="text-lg font-semibold">
          Project & Team Task Management
        </h1>

        <p className="hidden text-xs text-muted-foreground md:block">
          Manage your projects, team, and tasks
        </p>
      </div>

      <UserMenu user={user} />

    </header>
  );
}