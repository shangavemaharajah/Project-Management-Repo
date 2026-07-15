import { z } from "zod";
import { RoleName } from "@prisma/client";


export const createUserSchema = z.object({

    name:z.string().min(3),

    email:z.string().email(),

    password:z.string().min(6),

    roleId:z.number()

});


export const updateUserSchema = z.object({

    name:z.string().min(3).optional(),

    email:z.string().email().optional(),

    roleId:z.number().optional(),

});


export type CreateUserInput =
z.infer<typeof createUserSchema>;


export type UpdateUserInput =
z.infer<typeof updateUserSchema>;