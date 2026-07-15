"use client";

import { useForm } from "react-hook-form";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/src/components/ui/dialog";

import { Input } from "@/src/components/ui/input";
import { Button } from "@/src/components/ui/button";

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: any) => void;
  defaultValues?: any;
}

export default function UserForm({
  open,
  onClose,
  onSubmit,
  defaultValues,
}: Props) {
  const { register, handleSubmit } = useForm({
    defaultValues,
  });

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>

        <DialogHeader>
          <DialogTitle>
            {defaultValues ? "Edit User" : "Create User"}
          </DialogTitle>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
        >
          <Input
            placeholder="Name"
            {...register("name")}
          />

          <Input
            placeholder="Email"
            {...register("email")}
          />

          {!defaultValues && (
            <Input
              type="password"
              placeholder="Password"
              {...register("password")}
            />
          )}

          <Input
            placeholder="Role (ADMIN)"
            {...register("role")}
          />

          <Button className="w-full">
            Save
          </Button>
        </form>

      </DialogContent>
    </Dialog>
  );
}