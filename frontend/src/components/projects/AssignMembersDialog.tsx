"use client";

import { useEffect, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/src/components/ui/dialog";

import { Button } from "@/src/components/ui/button";

import { Checkbox } from "@/src/components/ui/checkbox";

import { Label } from "@/src/components/ui/label";

interface User {
  id: string;
  name: string;
}

interface Props {
  open: boolean;

  users: User[];

  selectedMembers: string[];

  loading?: boolean;

  onClose: () => void;

  onSave: (
    memberIds: string[]
  ) => Promise<void>;
}

export default function AssignMembersDialog({
  open,
  users,
  selectedMembers,
  loading = false,
  onClose,
  onSave,
}: Props) {
  const [selected, setSelected] =
    useState<string[]>([]);

  useEffect(() => {
    setSelected(selectedMembers);
  }, [selectedMembers]);

  function toggleMember(id: string) {
    if (selected.includes(id)) {
      setSelected(
        selected.filter((x) => x !== id)
      );
    } else {
      setSelected([...selected, id]);
    }
  }

  async function handleSave() {
    await onSave(selected);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={onClose}
    >
      <DialogContent className="sm:max-w-lg">

        <DialogHeader>

          <DialogTitle>
            Assign Team Members
          </DialogTitle>

        </DialogHeader>

        <div className="space-y-4 max-h-96 overflow-y-auto">

          {users.length === 0 && (
            <p className="text-sm text-gray-500">
              No users found.
            </p>
          )}

          {users.map((user) => (
            <div
              key={user.id}
              className="flex items-center space-x-3 rounded-lg border p-3"
            >
              <Checkbox
                checked={selected.includes(
                  user.id
                )}
                onCheckedChange={() =>
                  toggleMember(user.id)
                }
              />

              <Label className="cursor-pointer">
                {user.name}
              </Label>
            </div>
          ))}

        </div>

        <DialogFooter>

          <Button
            variant="outline"
            onClick={onClose}
          >
            Cancel
          </Button>

          <Button
            disabled={loading}
            onClick={handleSave}
          >
            {loading
              ? "Saving..."
              : "Save Members"}
          </Button>

        </DialogFooter>

      </DialogContent>
    </Dialog>
  );
}