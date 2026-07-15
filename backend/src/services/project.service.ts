import { prisma } from "../config/prisma.js";

class ProjectService {
  async getAll() {
    return prisma.project.findMany({
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        members: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
        tasks: true,
      },
    });
  }

  async getById(id: string) {
    return prisma.project.findUnique({
      where: { id },
      include: {
        createdBy: true,
        members: {
          include: {
            user: true,
          },
        },
        tasks: true,
      },
    });
  }

  async create(data: any) {
    const creator = await prisma.user.findUnique({
      where: {
        id: data.createdById,
      },
    });

    if (!creator) {
      throw new Error("Creator user not found");
    }

    return prisma.project.create({
      data: {
        name: data.name,
        description: data.description,
        status: data.status,
        priority: data.priority,
        createdById: data.createdById,
      },
    });
  }

  async update(id: string, data: any) {
    return prisma.project.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.project.delete({
      where: { id },
    });
  }

  async addMember(projectId: string, userId: string) {
    const project = await prisma.project.findUnique({
      where: { id: projectId },
    });

    if (!project) {
      throw new Error("Project not found");
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new Error("User not found");
    }

    return prisma.projectMember.create({
      data: {
        projectId,
        userId,
      },
    });
  }
}

export const projectService = new ProjectService();