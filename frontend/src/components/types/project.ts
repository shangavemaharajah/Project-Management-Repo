export type ProjectStatus =
  | "PLANNING"
  | "IN_PROGRESS"
  | "ACTIVE"
  | "COMPLETED";

export interface ProjectMember {
  id: string;
  name: string;
  email?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;

  members?: ProjectMember[];

  createdAt?: string;
  updatedAt?: string;
}

export interface CreateProjectDto {
  name: string;
  description?: string;
  status: ProjectStatus;
  priority?: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
  createdById?: string;
}

export interface UpdateProjectDto {
  name?: string;
  description?: string;
  status?: ProjectStatus;
}