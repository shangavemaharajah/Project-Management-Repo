"use client";

import { useEffect, useState } from "react";

import DashboardLayout from "@/src/components/layout/DashboardLayout";
import StatsCard from "@/src/components/dashboard/StatsCard";
import RecentProjectsTable from "@/src/components/dashboard/RecentProjectsTable";
import RecentTasksTable from "@/src/components/dashboard/RecentTasksTable";

import { dashboardService } from "@/src/components/services/dashboard";
import { DashboardResponse } from "@/src/components/types/dashboard";

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState<DashboardResponse | null>(null);

  useEffect(() => {
    dashboardService
      .getDashboard()
      .then(setDashboard)
      .catch(console.error);
  }, []);

  if (!dashboard) {
    return (
      <DashboardLayout>
        <p>Loading dashboard...</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Total Users"
          value={dashboard.stats.totalUsers}
        />

        <StatsCard
          title="Total Projects"
          value={dashboard.stats.totalProjects}
        />

        <StatsCard
          title="Completed Tasks"
          value={dashboard.stats.completedTasks}
        />

        <StatsCard
          title="Pending Tasks"
          value={dashboard.stats.pendingTasks}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <RecentProjectsTable
          projects={dashboard.recentProjects}
        />

        <RecentTasksTable
          tasks={dashboard.recentTasks}
        />
      </div>
    </DashboardLayout>
  );
}