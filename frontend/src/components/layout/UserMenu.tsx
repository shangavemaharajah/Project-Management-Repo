"use client";

import { useRouter } from "next/navigation";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";

import {
  Avatar,
  AvatarFallback,
} from "@/src/components/ui/avatar";

import { Button } from "@/src/components/ui/button";

import api from "@/src/components/services/api";

interface UserMenuProps {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export default function UserMenu({
  user,
}: UserMenuProps) {
  const router = useRouter();

  async function handleLogout() {
    try {
      await api.post("/auth/logout");
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      router.replace("/login");
      router.refresh();
    }
  }

  const initials = user.name
    .split(" ")
    .map((name) => name[0])
    .join("")
    .toUpperCase();

  return (
    <DropdownMenu>
  <DropdownMenuTrigger
    render={
      <Button
        variant="ghost"
        className="flex h-auto items-center gap-3 px-2 py-1"
      >
        <Avatar>
          <AvatarFallback>
            {initials}
          </AvatarFallback>
        </Avatar>

        <div className="hidden flex-col items-start md:flex">
          <span className="text-sm font-medium">
            {user.name}
          </span>

          <span className="text-xs text-muted-foreground">
            {user.role}
          </span>
        </div>
      </Button>
    }
  />

  <DropdownMenuContent align="end" className="w-64">
    {/* menu items */}
  </DropdownMenuContent>
</DropdownMenu>
  );
}