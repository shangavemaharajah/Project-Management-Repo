"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/src/components/ui/dialog";

import { Button } from "@/src/components/ui/button";

import { Input } from "@/src/components/ui/input";

import { Textarea } from "@/src/components/ui/textarea";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/src/components/ui/form";

import {
  CreateProjectDto,
  Project,
} from "@/src/components/types/project";

interface Props {
  open: boolean;

  onClose: () => void;

  onSubmit: (values: CreateProjectDto) => Promise<void>;

  project?: Project | null;

  loading?: boolean;
}

export default function ProjectForm({
  open,
  onClose,
  onSubmit,
  project,
  loading = false,
}: Props) {
  const form = useForm<CreateProjectDto>({
    defaultValues: {
      name: "",
      description: "",
      status: "PLANNING",
      priority: "MEDIUM",
      createdById: "00000000-0000-0000-0000-000000000000",
    },
  });

  useEffect(() => {
    if (project) {
      form.reset({
        name: project.name,
        description: project.description,
        status: project.status,
        priority: "MEDIUM",
        createdById: "00000000-0000-0000-0000-000000000000",
      });
    } else {
      form.reset({
        name: "",
        description: "",
        status: "PLANNING",
        priority: "MEDIUM",
        createdById: "00000000-0000-0000-0000-000000000000",
      });
    }
  }, [project, form]);

  async function handleSubmit(values: CreateProjectDto) {
    await onSubmit(values);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={onClose}
    >
      <DialogContent className="sm:max-w-lg">

        <DialogHeader>

          <DialogTitle>
            {project
              ? "Edit Project"
              : "Create Project"}
          </DialogTitle>

        </DialogHeader>

        <Form {...form}>

          <form
            onSubmit={form.handleSubmit(
              handleSubmit
            )}
            className="space-y-5"
          >
            <FormField
              control={form.control}
              name="name"
              rules={{
                required:
                  "Project name is required",
              }}
              render={({ field }) => (
                <FormItem>

                  <FormLabel>
                    Project Name
                  </FormLabel>

                  <FormControl>
                    <Input
                      placeholder="Website Redesign"
                      {...field}
                    />
                  </FormControl>

                  <FormMessage />

                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>

                  <FormLabel>
                    Description
                  </FormLabel>

                  <FormControl>
                    <Textarea
                      rows={4}
                      placeholder="Project description..."
                      {...field}
                    />
                  </FormControl>

                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>

                  <FormLabel>
                    Status
                  </FormLabel>

                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <FormControl>

                      <SelectTrigger>

                        <SelectValue />

                      </SelectTrigger>

                    </FormControl>

                    <SelectContent>

                      <SelectItem value="PLANNING">
                        Planning
                      </SelectItem>

                      <SelectItem value="ACTIVE">
                        Active
                      </SelectItem>

                      <SelectItem value="COMPLETED">
                        Completed
                      </SelectItem>

                    </SelectContent>

                  </Select>

                </FormItem>
              )}
            />

            <DialogFooter>

              <Button
                type="button"
                variant="outline"
                onClick={onClose}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={loading}
              >
                {loading
                  ? "Saving..."
                  : project
                  ? "Update Project"
                  : "Create Project"}
              </Button>

            </DialogFooter>

          </form>

        </Form>

      </DialogContent>
    </Dialog>
  );
}