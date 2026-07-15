import { prisma } from "../config/prisma.js";

class TaskService {
  async getAll() {
    return prisma.task.findMany({
      include: {
        project: {
          select: {
            name: true,
          },
        },

        assignedTo: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async getById(id: string) {
    return prisma.task.findUnique({
      where: {
        id,
      },

      include: {
        comments: {
          include: {
            user: {
              select: {
                name: true,
              },
            },
          },
        },
      },
    });
  }

  async create(data: any) {
    const project = await prisma.project.findUnique({
      where: {
        id: data.projectId,
      },
    });

    if (!project) {
      throw new Error("Project not found");
    }

    if (data.assignedToId) {
      const user = await prisma.user.findUnique({
        where: {
          id: data.assignedToId,
        },
      });

      if (!user) {
        throw new Error("Assigned user not found");
      }
    }

    return prisma.task.create({
      data,
    });
  }
  async update(id: string, data: any) {
    return prisma.task.update({
      where: {
        id,
      },

      data,
    });
  }

  async delete(id: string) {
    return prisma.task.delete({
      where: {
        id,
      },
    });
  }
}

export const taskService = new TaskService();
