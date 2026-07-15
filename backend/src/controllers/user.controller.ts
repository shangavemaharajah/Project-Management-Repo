import { Request, Response } from "express";

import {
  createUserSchema,
  updateUserSchema,
} from "../validators/user.validator.js";

import { userService } from "../services/user.service.js";

export const getUsers = async (req: Request, res: Response) => {
  const users = await userService.getAll();

  res.json(users);
};

export const createUser = async (req: Request, res: Response) => {
  const data = createUserSchema.parse(req.body);

  const user = await userService.create(data);

  res.status(201).json(user);
};

export const updateUser = async (req: Request, res: Response) => {
  const data = updateUserSchema.parse(req.body);

  const user = await userService.update(String(req.params.id), data);

  res.json(user);
};

export const deleteUser = async (
  req: Request,
  res: Response
) => {

  await userService.delete(
    String(req.params.id)
  );


  res.json({
    message: "User deleted",
  });

};