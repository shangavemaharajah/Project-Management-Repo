import { prisma } from "../config/prisma.js";
class ProjectService {
    async getAll() {
        return prisma.project.findMany({
            include: {
                createdBy: {
                    select: {
                        name: true,
                        email: true,
                    },
                },
                members: {
                    include: {
                        user: {
                            select: {
                                name: true,
                                email: true,
                            },
                        },
                    },
                },
            },
        });
    }
    async getById(id) {
        return prisma.project.findUnique({
            where: {
                id,
            },
            include: {
                members: {
                    include: {
                        user: true,
                    },
                },
                tasks: true,
            },
        });
    }
    async create(data) {
        return prisma.project.create({
            data,
            include: {
                createdBy: true,
            },
        });
    }
    async update(id, data) {
        return prisma.project.update({
            where: {
                id,
            },
            data,
        });
    }
    async delete(id) {
        return prisma.project.delete({
            where: {
                id,
            },
        });
    }
    async addMember(projectId, userId) {
        return prisma.projectMember.create({
            data: {
                projectId,
                userId,
            },
        });
    }
}
export const projectService = new ProjectService();
