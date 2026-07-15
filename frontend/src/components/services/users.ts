import api from "./api";
import { User } from "@/src/components/types/user";

export const usersService = {
  getAll: async () => {
    const res = await api.get<User[]>("/users");
    return res.data;
  },

  create: async (data: Partial<User> & { password: string }) => {
    const res = await api.post("/users", data);
    return res.data;
  },

  update: async (id: string, data: Partial<User>) => {
    const res = await api.put(`/users/${id}`, data);
    return res.data;
  },

  delete: async (id: string) => {
    const res = await api.delete(`/users/${id}`);
    return res.data;
  },
};