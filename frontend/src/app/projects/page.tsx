"use client";

import { useEffect, useState } from "react";

import DashboardLayout from "@/src/components/layout/DashboardLayout";

import ProjectsTable from "@/src/components/projects/ProjectsTable";
import ProjectForm from "@/src/components/projects/ProjectForm";
import AssignMembersDialog from "@/src/components/projects/AssignMembersDialog";
import DeleteProjectDialog from "@/src/components/projects/DeleteProjectDialog";

import { Button } from "@/src/components/ui/button";

import { Project, CreateProjectDto } from "@/src/components/types/project";

import { usersService } from "@/src/components/services/users";
import { projectsService } from "@/src/components/services/project";

interface User {
  id: string;
  name: string;
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);

  const [users, setUsers] = useState<User[]>([]);

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);

  const [assignProject, setAssignProject] = useState<Project | null>(null);

  const [formOpen, setFormOpen] = useState(false);

  const [assignOpen, setAssignOpen] = useState(false);

  const [deleteOpen, setDeleteOpen] = useState(false);

  const [loading, setLoading] = useState(false);

  // Load Projects

  async function loadProjects() {
    try {
      const data = await projectsService.getAll();

      setProjects(data);
    } catch (error) {
      console.error(error);
    }
  }

  // Load Users

  async function loadUsers() {
    try {
      const data = await usersService.getAll();

      setUsers(data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    loadProjects();
    loadUsers();
  }, []);

  // Create / Update Project

  async function handleSave(values: CreateProjectDto) {
    try {
      setLoading(true);

      if (selectedProject) {
        await projectsService.update(selectedProject.id, values);
      } else {
        await projectsService.create(values);
      }

      setFormOpen(false);

      setSelectedProject(null);

      await loadProjects();
    } finally {
      setLoading(false);
    }
  }

  // Delete Project

  async function handleDelete() {
    if (!projectToDelete) return;

    try {
      setLoading(true);

      await projectsService.delete(projectToDelete.id);

      setDeleteOpen(false);

      setProjectToDelete(null);

      await loadProjects();
    } finally {
      setLoading(false);
    }
  }

  // Assign Members

  async function handleAssign(memberIds: string[]) {
    if (!assignProject) return;

    try {
      setLoading(true);

      await projectsService.assignMembers(assignProject.id, memberIds);

      setAssignOpen(false);

      setAssignProject(null);

      await loadProjects();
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
              <span className="text-foreground">Projects</span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Projects
            </h1>

            <p className="mt-1 text-sm text-muted-foreground">
              Manage and track all your projects in one place.
            </p>
          </div>

          <Button
            onClick={() => {
              setSelectedProject(null);

              setFormOpen(true);
            }}
            className="h-11 rounded-xl px-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className="mr-2 text-lg">+</span>
            Create Project
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <div className="rounded-2xl border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  Total Projects
                </p>

                <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                  {projects.length}
                </h2>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-lg text-white">
                #
              </div>
            </div>
          </div>

          <div className="rounded-2xl border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  Planning
                </p>

                <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                  {
                    projects.filter(
                      (project) => project.status === "PLANNING"
                    ).length
                  }
                </h2>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-lg">
                ◷
              </div>
            </div>
          </div>

          <div className="rounded-2xl border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  In Progress
                </p>

                <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                  {
                    projects.filter(
                      (project) => project.status === "IN_PROGRESS"
                    ).length
                  }
                </h2>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-lg">
                ↗
              </div>
            </div>
          </div>

          <div className="rounded-2xl border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  Completed
                </p>

                <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                  {
                    projects.filter(
                      (project) => project.status === "COMPLETED"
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

        {/* Projects Table Container */}
        <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">

          <div className="flex flex-col gap-3 border-b px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold">
                All Projects
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                View, manage, and assign members to your projects.
              </p>
            </div>

            <div className="rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground">
              {projects.length}{" "}
              {projects.length === 1 ? "project" : "projects"}
            </div>
          </div>

          <div className="p-2 sm:p-4">
            <ProjectsTable
              projects={projects}
              onEdit={(project) => {
                setSelectedProject(project);

                setFormOpen(true);
              }}
              onDelete={(project) => {
                setProjectToDelete(project);

                setDeleteOpen(true);
              }}
              onAssign={(project) => {
                setAssignProject(project);

                setAssignOpen(true);
              }}
            />
          </div>

        </div>

      </div>

      {/* Dialogs */}

      <ProjectForm
        open={formOpen}
        project={selectedProject}
        loading={loading}
        onClose={() => {
          setFormOpen(false);

          setSelectedProject(null);
        }}
        onSubmit={handleSave}
      />

      <DeleteProjectDialog
        open={deleteOpen}
        loading={loading}
        onClose={() => {
          setDeleteOpen(false);

          setProjectToDelete(null);
        }}
        onConfirm={handleDelete}
      />

      <AssignMembersDialog
        open={assignOpen}
        users={users}
        selectedMembers={assignProject?.members?.map((m) => m.id) || []}
        loading={loading}
        onClose={() => {
          setAssignOpen(false);

          setAssignProject(null);
        }}
        onSave={handleAssign}
      />

    </div>
  </DashboardLayout>
);

}