import { Request, Response } from "express"
// import { Prisma } from "../generated/prisma/client"
import { prisma } from "../../config/db";

export const Register = async (req:Request, res:Response) => {
    const body = req.body;
    
    //check if staff exists to be able register as a staff
    // const staffExist = await prisma.staff.findUnique({
    //     where : {
    //         user_id: req.userId as string
    //     }
    // });

    // if(staffExist){
    //     return res.status(400).json({message: "You are not a valid staff member, Register/Login to be able to access"});
    // }

    //We need a department ID
    const getDepartment = await prisma.department.findUnique({
        where: {department_name: body.role}
    })

    if (!getDepartment) {
    return res.status(400).json({ 
        error: `No department found for role: ${body.role}` 
    });
    }
    

    //Register a staff
    const newStaff = await prisma.staff.create({
        data: {
            user_id: req.userId as string,
            first_name: body.first_name,
            last_name: body.last_name,
            DOB: new Date(body.DOB),
            gender: body.gender,
            role: body.role,
            department_id: getDepartment?.id as string,
            license_number: body.license_number,
            hire_date: new Date(body.hire_date),
            isActive: body.isActive

        }
    })

    return res.status(200).json({message: "A new Staff has been created", newStaff});
}

export const GetAllStaff  = async (req:Request, res:Response) => {
    const role = req.query.role as string;
    const gender = req.query.gender as string; 

    //create the where clause
    const where:any = {};

    if(role){
        where.role = role
    }

    if(gender){
        where.gender = gender
    }

    const allStaff = await prisma.staff.findMany({
        where
    });

    const staffNumber = allStaff.length;

    return res.status(200).json({message: "All staff retrieved", staffNumber, allStaff});
    
}

export const GetStaffById = async (req:Request, res:Response) => {
    const { id } = req.params;

    if(!id){
        return res.status(400).json({message: "Staff ID is required"});
    }

    const staff = await prisma.staff.findUnique({
        where: {
            id: id as string
        }
    })

    if(!staff){
        return res.status(404).json({message: "Staff not found"});
    }

    return res.status(200).json({message: "Staff found", staff});
}

export const UpdateStaffById = async (req:Request, res:Response) => {
    const { id } = req.params;

    if(!id){
        return res.status(400).json({message: "Staff ID is required"});
    }

    const updatedStaff = await prisma.staff.update({
        where: {
            id: id as string
        },
        data: req.body
    })

    if(!updatedStaff){
        return res.status(404).json({message: "Staff not found"});
    }

    return res.status(200).json({message: "Staff updated", updatedStaff});
}

export const DeleteStaffById = async (req:Request, res:Response) => {
    const {id} = req.params;

    const staff = await prisma.staff.findUnique({
        where: {
            id: id as string
        }
    })
    if(!staff){
        return res.status(404).json({message: "Staff not found"})
    }

    const deletedStaff = await prisma.staff.delete({
        where: {
            id: id as string
        }
    })
    return res.status(200).json({message: "Staff deleted", staff: deletedStaff})
}

export const GetStaffAppointments = async (req:Request, res:Response) => {
    const { id } = req.params;

    if(!id){
        return res.status(400).json({message: "Staff ID is required"});
    }
    const staffAppointments = await prisma.staff.findUnique({
        where: {
            user_id: id as string
        },
        include: {
            appointments: true  // This includes all related appointments
        }
    })



    return res.status(200).json({
        message: "Staff appointments retrieved", 
        appointments: staffAppointments?.appointments});
}