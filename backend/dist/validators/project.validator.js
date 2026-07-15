import { z } from "zod";
import { ProjectStatus, Priority } from "@prisma/client";
export const createProjectSchema = z.object({
    name: z.string()
        .min(3),
    description: z.string()
        .optional(),
    status: z.nativeEnum(ProjectStatus)
        .optional(),
    priority: z.nativeEnum(Priority)
        .optional(),
    createdById: z.string()
});
export const updateProjectSchema = z.object({
    name: z.string()
        .optional(),
    description: z.string()
        .optional(),
    status: z.nativeEnum(ProjectStatus)
        .optional(),
    priority: z.nativeEnum(Priority)
        .optional()
});
