import { prisma } from "../config/prisma.js";
import bcrypt from "bcrypt";
class UserService {
    async getAll() {
        return prisma.user.findMany({
            select: {
                id: true,
                name: true,
                email: true,
                createdAt: true,
                role: {
                    select: {
                        name: true,
                    },
                },
            },
        });
    }
    async create(data) {
        const password = await bcrypt.hash(data.password, 12);
        return prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                password,
                roleId: data.roleId,
            },
            select: {
                id: true,
                name: true,
                email: true,
                role: {
                    select: {
                        name: true,
                    },
                },
            },
        });
    }
    async update(id, data) {
        return prisma.user.update({
            where: {
                id,
            },
            data,
        });
    }
    async delete(id) {
        return prisma.user.delete({
            where: {
                id,
            },
        });
    }
}
export const userService = new UserService();
