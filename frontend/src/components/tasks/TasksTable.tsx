"use client";

import { Task } from "@/src/components/types/task";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";

import { Button } from "@/src/components/ui/button";

import { Badge } from "@/src/components/ui/badge";


interface Props {

  tasks: Task[];

  onEdit: (task: Task) => void;

  onDelete: (task: Task) => void;

  onStatusChange: (task: Task) => void;

}



export default function TasksTable({
  tasks,
  onEdit,
  onDelete,
  onStatusChange,
}: Props) {


  function getStatusVariant(status:string){

    switch(status){

      case "COMPLETED":
        return "default";

      case "IN_PROGRESS":
        return "secondary";

      default:
        return "outline";

    }

  }



  function getPriorityVariant(priority:string){

    switch(priority){

      case "HIGH":
        return "destructive";


      case "MEDIUM":
        return "secondary";


      default:
        return "outline";

    }

  }



  return (

    <div className="rounded-lg border bg-white">


      <Table>


        <TableHeader>

          <TableRow>


            <TableHead>
              Task
            </TableHead>


            <TableHead>
              Project
            </TableHead>


            <TableHead>
              Assigned To
            </TableHead>


            <TableHead>
              Status
            </TableHead>


            <TableHead>
              Priority
            </TableHead>


            <TableHead className="text-right">
              Actions
            </TableHead>


          </TableRow>

        </TableHeader>




        <TableBody>


          {
            tasks.length === 0 ? (

              <TableRow>

                <TableCell
                  colSpan={6}
                  className="text-center py-8"
                >

                  No Tasks Found

                </TableCell>


              </TableRow>


            ) : (


              tasks.map((task)=>(


                <TableRow
                  key={task.id}
                >



                  <TableCell
                    className="font-medium"
                  >

                    {task.title}

                  </TableCell>



                  <TableCell>

                    {task.project?.name}

                  </TableCell>




                  <TableCell>

                    {
                      task.assignedTo?.name
                      ||
                      "Unassigned"
                    }

                  </TableCell>




                  <TableCell>


                    <Badge
                      variant={
                        getStatusVariant(
                          task.status
                        )
                      }
                    >

                      {task.status}

                    </Badge>


                  </TableCell>




                  <TableCell>


                    <Badge
                      variant={
                        getPriorityVariant(
                          task.priority
                        )
                      }
                    >

                      {task.priority}

                    </Badge>


                  </TableCell>




                  <TableCell
                    className="text-right space-x-2"
                  >


                    <Button

                      size="sm"

                      variant="outline"

                      onClick={() =>
                        onStatusChange(task)
                      }

                    >

                      Status

                    </Button>




                    <Button

                      size="sm"

                      variant="outline"

                      onClick={() =>
                        onEdit(task)
                      }

                    >

                      Edit

                    </Button>




                    <Button

                      size="sm"

                      variant="destructive"

                      onClick={() =>
                        onDelete(task)
                      }

                    >

                      Delete

                    </Button>



                  </TableCell>



                </TableRow>


              ))

            )

          }


        </TableBody>


      </Table>


    </div>

  );

}