import api from "./api";

import {
  Task,
  CreateTaskDto
} from "@/src/components/types/task";


export const tasksService = {


  async getAll(){

    const res =
      await api.get<Task[]>("/tasks");

    return res.data;

  },



  async create(
    data:CreateTaskDto
  ){

    const res =
      await api.post(
        "/tasks",
        data
      );

    return res.data;

  },



  async update(
    id:string,
    data:Partial<CreateTaskDto>
  ){

    const res =
      await api.put(
        `/tasks/${id}`,
        data
      );

    return res.data;

  },



  async updateStatus(
    id:string,
    status:string
  ){

    const res =
      await api.patch(
        `/tasks/${id}/status`,
        {
          status
        }
      );

    return res.data;

  },



  async delete(
    id:string
  ){

    return api.delete(
      `/tasks/${id}`
    );

  }


};