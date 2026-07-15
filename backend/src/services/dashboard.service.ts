import { prisma } from "../config/prisma.js";

class DashboardService {
  async getDashboard() {
    const [totalUsers, totalProjects, completedTasks, pendingTasks, recentProjects, recentTasks] = await Promise.all([
      prisma.user.count(),
      prisma.project.count(),
      prisma.task.count({ where: { status: "DONE" } }),
      prisma.task.count({ where: { status: { not: "DONE" } } }),
      prisma.project.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        select: {
          id: true,
          name: true,
          status: true,
          createdAt: true,
        },
      }),
      prisma.task.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        include: {
          project: {
            select: { name: true },
          },
        },
      }),
    ]);

    return {
      stats: {
        totalUsers,
        totalProjects,
        completedTasks,
        pendingTasks,
      },
      recentProjects: recentProjects.map((project) => ({
        id: project.id,
        name: project.name,
        status: project.status,
        createdAt: project.createdAt.toISOString(),
      })),
      recentTasks: recentTasks.map((task) => ({
        id: task.id,
        title: task.title,
        status: task.status,
        project: {
          name: task.project.name,
        },
      })),
    };
  }
}

export const dashboardService = new DashboardService();
