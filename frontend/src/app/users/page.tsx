"use client";

import { useEffect, useState } from "react";

import DashboardLayout from "@/src/components/layout/DashboardLayout";
import UsersTable from "@/src/components/users/UsersTable";
import UserForm from "@/src/components/users/UserForm";
import DeleteUserDialog from "@/src/components/users/DeleteUserDialog";

import { usersService } from "@/src/components/services/users";
import { User } from "@/src/components/types/user";
import { Button } from "@/src/components/ui/button";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [openForm, setOpenForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deleteUser, setDeleteUser] = useState<User | null>(null);

  const loadUsers = async () => {
    try {
      const data = await usersService.getAll();
      setUsers(data);
    } catch (err) {
      console.error("Failed to load users", err);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleSave = async (values: any) => {
    if (editingUser) {
      await usersService.update(editingUser.id, values);
    } else {
      await usersService.create(values);
    }

    setOpenForm(false);
    setEditingUser(null);
    loadUsers();
  };

  const handleDelete = async () => {
    if (!deleteUser) return;

    await usersService.delete(deleteUser.id);
    setDeleteUser(null);
    loadUsers();
  };

  return (
    <DashboardLayout>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-3xl font-bold">Users</h2>

        <Button onClick={() => setOpenForm(true)}>
          Create User
        </Button>
      </div>

      <UsersTable
        users={users}
        onEdit={(user) => {
          setEditingUser(user);
          setOpenForm(true);
        }}
        onDelete={setDeleteUser}
      />

      <UserForm
        open={openForm}
        onClose={() => {
          setOpenForm(false);
          setEditingUser(null);
        }}
        onSubmit={handleSave}
        defaultValues={editingUser ?? undefined}
      />

      <DeleteUserDialog
        open={!!deleteUser}
        onClose={() => setDeleteUser(null)}
        onConfirm={handleDelete}
      />
    </DashboardLayout>
  );
}