"use client";

import { useEffect, useState } from "react";

import DashboardLayout from "@/src/components/layout/DashboardLayout";

import TasksTable from "@/src/components/tasks/TasksTable";
import TaskForm from "@/src/components/tasks/TaskForm";
import DeleteTaskDialog from "@/src/components/tasks/DeleteTaskDialog";
import UpdateStatusDialog from "@/src/components/tasks/UpdateStatusDialog";

import { Button } from "@/src/components/ui/button";

import { Task, CreateTaskDto } from "@/src/components/types/task";

import { tasksService } from "@/src/components/services/task";
import { projectsService } from "@/src/components/services/project";
import { usersService } from "@/src/components/services/users";

interface Project {
  id: string;
  name: string;
}

interface User {
  id: string;
  name: string;
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const [projects, setProjects] = useState<Project[]>([]);

  const [users, setUsers] = useState<User[]>([]);

  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const [deleteTask, setDeleteTask] = useState<Task | null>(null);

  const [statusTask, setStatusTask] = useState<Task | null>(null);

  const [formOpen, setFormOpen] = useState(false);

  const [deleteOpen, setDeleteOpen] = useState(false);

  const [statusOpen, setStatusOpen] = useState(false);

  const [loading, setLoading] = useState(false);

  async function loadData() {
    try {
      const [tasksData, projectsData, usersData] = await Promise.all([
        tasksService.getAll(),

        projectsService.getAll(),

        usersService.getAll(),
      ]);

      setTasks(tasksData);

      setProjects(projectsData);

      setUsers(usersData);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleSave(values: CreateTaskDto) {
    try {
      setLoading(true);

      if (selectedTask) {
        await tasksService.update(
          selectedTask.id,

          values,
        );
      } else {
        await tasksService.create(values);
      }

      setFormOpen(false);

      setSelectedTask(null);

      await loadData();
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    if (!deleteTask) return;

    try {
      setLoading(true);

      await tasksService.delete(deleteTask.id);

      setDeleteOpen(false);

      setDeleteTask(null);

      await loadData();
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusUpdate(status: string) {
    if (!statusTask) return;

    try {
      setLoading(true);

      await tasksService.updateStatus(
        statusTask.id,

        status,
      );

      setStatusOpen(false);

      setStatusTask(null);

      await loadData();
    } finally {
      setLoading(false);
    }
  }

  return (
  <DashboardLayout>
    <div className="min-h-full bg-[#fafafa]">
      <div className="mx-auto max-w-[1600px] px-6 py-8 lg:px-10">

        {/* Header */}
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
              <span>Workspace</span>
              <span>/</span>
              <span className="text-foreground">Tasks</span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Tasks
            </h1>

            <p className="mt-1 text-sm text-muted-foreground">
              Organize, assign, and track your team's work.
            </p>
          </div>

          <Button
            onClick={() => {
              setSelectedTask(null);

              setFormOpen(true);
            }}
            className="h-11 rounded-xl px-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className="mr-2 text-lg">+</span>
            Create Task
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {/* Total Tasks */}
          <div className="rounded-2xl border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  Total Tasks
                </p>

                <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                  {tasks.length}
                </h2>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-lg text-white">
                #
              </div>
            </div>
          </div>

          {/* Todo */}
          <div className="rounded-2xl border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  To Do
                </p>

                <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                  {
                    tasks.filter(
                      (task) => task.status === "TODO"
                    ).length
                  }
                </h2>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-lg">
                ○
              </div>
            </div>
          </div>

          {/* In Progress */}
          <div className="rounded-2xl border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  In Progress
                </p>

                <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                  {
                    tasks.filter(
                      (task) => task.status === "IN_PROGRESS"
                    ).length
                  }
                </h2>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-lg">
                ↗
              </div>
            </div>
          </div>

          {/* Completed */}
          <div className="rounded-2xl border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  Completed
                </p>

                <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                  {
                    tasks.filter(
                      (task) => task.status === "COMPLETED"
                    ).length
                  }
                </h2>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-lg">
                ✓
              </div>
            </div>
          </div>

        </div>

        {/* Tasks Table */}
        <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">

          {/* Table Header */}
          <div className="flex flex-col gap-3 border-b px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold">
                All Tasks
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                View, manage, assign, and update task statuses.
              </p>
            </div>

            <div className="rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground">
              {tasks.length}{" "}
              {tasks.length === 1 ? "task" : "tasks"}
            </div>
          </div>

          {/* Table Content */}
          <div className="p-2 sm:p-4">
            <TasksTable
              tasks={tasks}
              onEdit={(task) => {
                setSelectedTask(task);

                setFormOpen(true);
              }}
              onDelete={(task) => {
                setDeleteTask(task);

                setDeleteOpen(true);
              }}
              onStatusChange={(task) => {
                setStatusTask(task);

                setStatusOpen(true);
              }}
            />
          </div>

        </div>

      </div>

      {/* Dialogs */}

      <TaskForm
        open={formOpen}
        task={selectedTask}
        projects={projects}
        users={users}
        loading={loading}
        onClose={() => {
          setFormOpen(false);

          setSelectedTask(null);
        }}
        onSubmit={handleSave}
      />

      <DeleteTaskDialog
        open={deleteOpen}
        loading={loading}
        onClose={() => {
          setDeleteOpen(false);

          setDeleteTask(null);
        }}
        onConfirm={handleDelete}
      />

      <UpdateStatusDialog
        open={statusOpen}
        currentStatus={statusTask?.status || "TODO"}
        loading={loading}
        onClose={() => {
          setStatusOpen(false);

          setStatusTask(null);
        }}
        onSave={handleStatusUpdate}
      />

    </div>
  </DashboardLayout>
);
}