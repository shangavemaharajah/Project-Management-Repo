export type TaskStatus =
  | "TODO"
  | "IN_PROGRESS"
  | "COMPLETED";


export type TaskPriority =
  | "LOW"
  | "MEDIUM"
  | "HIGH";


export interface TaskUser {
  id:string;
  name:string;
}


export interface TaskProject {
  id:string;
  name:string;
}


export interface Task {

  id:string;

  title:string;

  description:string;

  status:TaskStatus;

  priority:TaskPriority;


  project:{
    id:string;
    name:string;
  };


  assignedTo?:{
    id:string;
    name:string;
  };


  createdAt?:string;

}



export interface CreateTaskDto {

  title:string;

  description:string;

  projectId:string;

  assignedToId:string;

  priority:TaskPriority;

}