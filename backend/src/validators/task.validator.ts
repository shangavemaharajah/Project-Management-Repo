import { z } from "zod";
import {
 TaskStatus,
 Priority
} from "@prisma/client";


export const createTaskSchema = z.object({

 title:z.string()
 .min(3),

 description:z.string()
 .optional(),

 priority:z.nativeEnum(Priority)
 .optional(),

 status:z.nativeEnum(TaskStatus)
 .optional(),

 projectId:z.string(),

 assignedToId:z.string()
 .optional()

});



export const updateTaskSchema = z.object({

 title:z.string()
 .optional(),

 description:z.string()
 .optional(),

 status:z.nativeEnum(TaskStatus)
 .optional(),

 priority:z.nativeEnum(Priority)
 .optional(),

 assignedToId:z.string()
 .optional()

});