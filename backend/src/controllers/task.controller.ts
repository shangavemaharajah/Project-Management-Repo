import { Request, Response } from "express";

import {
  createTaskSchema,
  updateTaskSchema,
} from "../validators/task.validator.js";

import { taskService } from "../services/task.service.js";

export const getTasks = async (req: Request, res: Response) => {
  const tasks = await taskService.getAll();

  res.json(tasks);
};

export const getTask = async (req: Request, res: Response) => {
  const task = await taskService.getById(String(req.params.id));

  res.json(task);
};

export const createTask = async (req: Request, res: Response) => {
  const data = createTaskSchema.parse(req.body);

  const task = await taskService.create(data);

  res.status(201).json(task);
};

export const updateTask = async (req: Request, res: Response) => {
  const data = updateTaskSchema.parse(req.body);

  const task = await taskService.update(
    String(req.params.id),

    data,
  );

  res.json(task);
};

export const deleteTask = async (req: Request, res: Response) => {
  await taskService.delete(String(req.params.id));

  res.json({
    message: "Task deleted",
  });
};
