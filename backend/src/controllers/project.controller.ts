import { Request, Response } from "express";

import {
  createProjectSchema,
  updateProjectSchema,
} from "../validators/project.validator.js";

import { projectService } from "../services/project.service.js";

export const getProjects = async (req: Request, res: Response) => {
  const projects = await projectService.getAll();

  res.json(projects);
};

export const getProject = async (req: Request, res: Response) => {
  const project = await projectService.getById(String(req.params.id));

  res.json(project);
};

export const createProject = async (req: Request, res: Response) => {
  const data = createProjectSchema.parse(req.body);

  const project = await projectService.create(data);

  res.status(201).json(project);
};

export const updateProject = async (req: Request, res: Response) => {
  const data = updateProjectSchema.parse(req.body);

  const project = await projectService.update(
    String(req.params.id),

    data,
  );

  res.json(project);
};

export const deleteProject = async (req: Request, res: Response) => {
  await projectService.delete(String(req.params.id));

  res.json({
    message: "Project deleted",
  });
};

export const addMember = async (req: Request, res: Response) => {
  const project = await projectService.addMember(
    String(req.params.id),

    req.body.userId,
  );

  res.json(project);
};
