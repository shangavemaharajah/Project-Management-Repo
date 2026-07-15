export interface DashboardStats {
  totalUsers: number;
  totalProjects: number;
  completedTasks: number;
  pendingTasks: number;
}

export interface RecentProject {
  id: string;
  name: string;
  status: string;
  createdAt: string;
}

export interface RecentTask {
  id: string;
  title: string;
  status: string;
  project: {
    name: string;
  };
}

export interface DashboardResponse {
  stats: DashboardStats;
  recentProjects: RecentProject[];
  recentTasks: RecentTask[];
}