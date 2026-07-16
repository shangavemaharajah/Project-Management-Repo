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
        <div className="flex items-center justify-center min-h-[70vh]">
          <div className="rounded-2xl bg-white dark:bg-slate-900 shadow-xl border border-slate-200 dark:border-slate-800 px-10 py-8">
            <p className="text-lg font-medium text-slate-600 dark:text-slate-300 animate-pulse">
              Loading dashboard...
            </p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">

        {/* Header */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 p-8 shadow-2xl">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>

          <div className="relative z-10">
            <h1 className="text-4xl font-extrabold tracking-tight text-white">
              Dashboard
            </h1>

            <p className="mt-2 text-blue-100 text-lg">
              Welcome back! Here's an overview of your projects and team activity.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">

          <div className="transition duration-300 hover:-translate-y-2 hover:scale-[1.02]">
            <StatsCard
              title="Total Users"
              value={dashboard.stats.totalUsers}
            />
          </div>

          <div className="transition duration-300 hover:-translate-y-2 hover:scale-[1.02]">
            <StatsCard
              title="Total Projects"
              value={dashboard.stats.totalProjects}
            />
          </div>

          <div className="transition duration-300 hover:-translate-y-2 hover:scale-[1.02]">
            <StatsCard
              title="Completed Tasks"
              value={dashboard.stats.completedTasks}
            />
          </div>

          <div className="transition duration-300 hover:-translate-y-2 hover:scale-[1.02]">
            <StatsCard
              title="Pending Tasks"
              value={dashboard.stats.pendingTasks}
            />
          </div>

        </div>

        {/* Tables */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl p-5 transition hover:shadow-2xl">
            <RecentProjectsTable
              projects={dashboard.recentProjects}
            />
          </div>

          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl p-5 transition hover:shadow-2xl">
            <RecentTasksTable
              tasks={dashboard.recentTasks}
            />
          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}