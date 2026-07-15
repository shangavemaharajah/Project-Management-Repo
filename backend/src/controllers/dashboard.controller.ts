import { Request, Response } from "express";

import { dashboardService } from "../services/dashboard.service";

export const getDashboard = async (_req: Request, res: Response) => {
  const dashboard = await dashboardService.getDashboard();

  res.json(dashboard);
};
