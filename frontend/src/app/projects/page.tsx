"use client";

import { useEffect, useState } from "react";

import DashboardLayout from "@/src/components/layout/DashboardLayout";

import ProjectsTable from "@/src/components/projects/ProjectsTable";
import ProjectForm from "@/src/components/projects/ProjectForm";
import AssignMembersDialog from "@/src/components/projects/AssignMembersDialog";
import DeleteProjectDialog from "@/src/components/projects/DeleteProjectDialog";

import { Button } from "@/src/components/ui/button";

import {
  Project,
  CreateProjectDto,
} from "@/src/components/types/project";

import { usersService } from "@/src/components/services/users";
import { projectsService } from "@/src/components/services/project";


interface User {
  id: string;
  name: string;
}


export default function ProjectsPage() {

  const [projects, setProjects] =
    useState<Project[]>([]);


  const [users, setUsers] =
    useState<User[]>([]);


  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);


  const [projectToDelete, setProjectToDelete] =
    useState<Project | null>(null);


  const [assignProject, setAssignProject] =
    useState<Project | null>(null);



  const [formOpen, setFormOpen] =
    useState(false);


  const [assignOpen, setAssignOpen] =
    useState(false);


  const [deleteOpen, setDeleteOpen] =
    useState(false);



  const [loading, setLoading] =
    useState(false);



  // Load Projects

  async function loadProjects() {

    try {

      const data =
        await projectsService.getAll();

      setProjects(data);

    } catch(error){

      console.error(error);

    }

  }



  // Load Users

  async function loadUsers(){

    try{

      const data =
        await usersService.getAll();

      setUsers(data);

    }
    catch(error){

      console.error(error);

    }

  }



  useEffect(()=>{

    loadProjects();
    loadUsers();

  },[]);





  // Create / Update Project

  async function handleSave(
    values: CreateProjectDto
  ){

    try{

      setLoading(true);


      if(selectedProject){

        await projectsService.update(
          selectedProject.id,
          values
        );


      }else{


        await projectsService.create(
          values
        );


      }



      setFormOpen(false);

      setSelectedProject(null);


      await loadProjects();


    }
    finally{

      setLoading(false);

    }

  }





  // Delete Project

  async function handleDelete(){


    if(!projectToDelete)
      return;



    try{

      setLoading(true);


      await projectsService.delete(
        projectToDelete.id
      );


      setDeleteOpen(false);

      setProjectToDelete(null);


      await loadProjects();


    }
    finally{

      setLoading(false);

    }

  }





  // Assign Members

  async function handleAssign(
    memberIds:string[]
  ){


    if(!assignProject)
      return;



    try{

      setLoading(true);


      await projectsService.assignMembers(
        assignProject.id,
        memberIds
      );


      setAssignOpen(false);

      setAssignProject(null);


      await loadProjects();


    }
    finally{

      setLoading(false);

    }

  }





  return (

    <DashboardLayout>


      <div className="flex justify-between items-center mb-6">


        <h1 className="text-3xl font-bold">
          Projects
        </h1>


        <Button
          onClick={()=>{

            setSelectedProject(null);

            setFormOpen(true);

          }}
        >

          Create Project

        </Button>


      </div>



      <ProjectsTable

        projects={projects}


        onEdit={(project)=>{

          setSelectedProject(project);

          setFormOpen(true);

        }}



        onDelete={(project)=>{

          setProjectToDelete(project);

          setDeleteOpen(true);

        }}



        onAssign={(project)=>{

          setAssignProject(project);

          setAssignOpen(true);

        }}

      />






      <ProjectForm


        open={formOpen}


        project={selectedProject}


        loading={loading}


        onClose={()=>{

          setFormOpen(false);

          setSelectedProject(null);

        }}


        onSubmit={handleSave}


      />







      <DeleteProjectDialog


        open={deleteOpen}


        loading={loading}


        onClose={()=>{

          setDeleteOpen(false);

          setProjectToDelete(null);

        }}


        onConfirm={handleDelete}


      />








      <AssignMembersDialog


        open={assignOpen}


        users={users}


        selectedMembers={
          assignProject?.members?.map(
            m=>m.id
          ) || []
        }


        loading={loading}


        onClose={()=>{

          setAssignOpen(false);

          setAssignProject(null);

        }}


        onSave={handleAssign}


      />



    </DashboardLayout>

  );

}