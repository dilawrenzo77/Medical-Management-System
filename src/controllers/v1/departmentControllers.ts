import { Request, Response } from "express";
import { Prisma } from "../../generated/prisma/client";
import { prisma } from "../../config/db";

export const CreateDepartment =  async (req:Request, res:Response) => {
    const body:Prisma.DepartmentCreateInput =  req.body;

    //Check if department exists
    const departmentExists =  await prisma.department.findUnique({
        where : {
            department_name: body.department_name
        }
    })

    if(departmentExists){
        return res.status(400).json("This department already exist");
    }

    const newDepartment = await prisma.department.create({
        data: {
            department_name: body.department_name,
            department_head: body.department_head
        }
    })

    return res.status(200).json({message: "A new Department has been created", newDepartment});
}

export const GetAllDepartments =  async (req:Request, res:Response) => {
    const allDepartments = await prisma.department.findMany();

    return res.status(200).json({message: "All available departments", allDepartments});
}


export const UpdateDepartment =  async (req:Request, res:Response) => {
    const { id } = req.params;

    //Check if department exists
    const departmentExists =  await prisma.department.findUnique({
        where : {
            id: id as string
        }
    })

    if(!departmentExists){
        return res.status(400).json("This department doesnt exist with that ID");
    }

    const updatedDepartment = await prisma.department.update({
        where: {
            id: id as string
        },
        data: req.body
    })

    return res.status(200).json({message: "A Department has been Updated", updatedDepartment});
}