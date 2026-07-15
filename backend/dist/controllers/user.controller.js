import { createUserSchema, updateUserSchema, } from "../validators/user.validator.js";
import { userService } from "../services/user.service.js";
export const getUsers = async (req, res) => {
    const users = await userService.getAll();
    res.json(users);
};
export const createUser = async (req, res) => {
    const data = createUserSchema.parse(req.body);
    const user = await userService.create(data);
    res.status(201).json(user);
};
export const updateUser = async (req, res) => {
    const data = updateUserSchema.parse(req.body);
    const user = await userService.update(String(req.params.id), data);
    res.json(user);
};
export const deleteUser = async (req, res) => {
    await userService.delete(String(req.params.id));
    res.json({
        message: "User deleted",
    });
};
