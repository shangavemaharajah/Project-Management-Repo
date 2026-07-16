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
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Tasks</h1>

        <Button
          onClick={() => {
            setSelectedTask(null);

            setFormOpen(true);
          }}
        >
          Create Task
        </Button>
      </div>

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
    </DashboardLayout>
  );
}
