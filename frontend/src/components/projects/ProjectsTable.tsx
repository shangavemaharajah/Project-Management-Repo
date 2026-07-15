"use client";

import { Project } from "@/src/components/types/project";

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
  projects: Project[];

  onEdit: (project: Project) => void;

  onDelete: (project: Project) => void;

  onAssign: (project: Project) => void;
}

export default function ProjectsTable({
  projects,
  onEdit,
  onDelete,
  onAssign,
}: Props) {
  const getStatusVariant = (
    status: string
  ):
    | "default"
    | "secondary"
    | "outline" => {
    switch (status) {
      case "ACTIVE":
        return "default";

      case "PLANNING":
        return "secondary";

      case "COMPLETED":
        return "outline";

      default:
        return "secondary";
    }
  };

  return (
    <div className="rounded-lg border bg-white">
      <Table>

        <TableHeader>

          <TableRow>

            <TableHead>Name</TableHead>

            <TableHead>Description</TableHead>

            <TableHead>Status</TableHead>

            <TableHead>Members</TableHead>

            <TableHead className="text-right">
              Actions
            </TableHead>

          </TableRow>

        </TableHeader>

        <TableBody>

          {projects.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={5}
                className="text-center py-8"
              >
                No Projects Found
              </TableCell>
            </TableRow>
          ) : (
            projects.map((project) => (
              <TableRow key={project.id}>

                <TableCell className="font-medium">
                  {project.name}
                </TableCell>

                <TableCell>
                  {project.description}
                </TableCell>

                <TableCell>
                  <Badge
                    variant={getStatusVariant(
                      project.status
                    )}
                  >
                    {project.status}
                  </Badge>
                </TableCell>

                <TableCell>
                  {project.members?.length || 0}
                </TableCell>

                <TableCell className="text-right space-x-2">

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      onAssign(project)
                    }
                  >
                    Members
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      onEdit(project)
                    }
                  >
                    Edit
                  </Button>

                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() =>
                      onDelete(project)
                    }
                  >
                    Delete
                  </Button>

                </TableCell>

              </TableRow>
            ))
          )}

        </TableBody>

      </Table>
    </div>
  );
}