import { z } from "zod";
import { ProjectStatus, Priority } from "@prisma/client";

export const createProjectSchema = z.object({
  name: z.string().min(3, "Project name is required"),

  description: z.string().optional(),

  status: z.nativeEnum(ProjectStatus).default(ProjectStatus.PLANNING),

  priority: z.nativeEnum(Priority).default(Priority.MEDIUM),

  createdById: z.string().uuid("Invalid User ID"),
});

export const updateProjectSchema = z.object({
  name: z.string().min(3).optional(),

  description: z.string().optional(),

  status: z.nativeEnum(ProjectStatus).optional(),

  priority: z.nativeEnum(Priority).optional(),
});