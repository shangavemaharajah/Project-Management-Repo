import api from "./api";
import {
  Project,
  CreateProjectDto,
  UpdateProjectDto,
} from "@/src/components/types/project";

export const projectsService = {
  async getAll() {
    const res = await api.get<Project[]>("/projects");
    return res.data;
  },

  async getById(id: string) {
    const res = await api.get<Project>(`/projects/${id}`);
    return res.data;
  },

  async create(data: CreateProjectDto) {
    const payload = {
      ...data,
      description: data.description ?? "",
      priority: data.priority ?? "MEDIUM",
      createdById: data.createdById ?? "00000000-0000-0000-0000-000000000000",
    };

    const res = await api.post("/projects", payload);
    return res.data;
  },

  async update(
    id: string,
    data: UpdateProjectDto
  ) {
    const res = await api.put(`/projects/${id}`, data);
    return res.data;
  },

  async delete(id: string) {
    const res = await api.delete(`/projects/${id}`);
    return res.data;
  },

  async assignMembers(
    projectId: string,
    memberIds: string[]
  ) {
    const res = await api.post(
      `/projects/${projectId}/members`,
      {
        memberIds,
      }
    );

    return res.data;
  },
};