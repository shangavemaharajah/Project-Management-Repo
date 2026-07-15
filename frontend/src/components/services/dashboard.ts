import api from "./api";
import { DashboardResponse } from "@/src/components/types/dashboard";

export const dashboardService = {
  async getDashboard() {
    const res = await api.get<DashboardResponse>("/dashboard");
    return res.data;
  },
};