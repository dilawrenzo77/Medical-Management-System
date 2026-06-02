import { Request, Response } from "express";
import { Prisma } from "../../generated/prisma/client";
import { prisma } from "../../config/db";

export const NewAppointment = async (req:Request, res:Response) => {
    const body = req.body;
    const createTimeObject = (timeString:string) => {
        // If time is like "14:30:00" or "14:30"
        return new Date(`1970-01-01T${timeString}`);
    };

    const newAppointment = await prisma.appointments.create({
        data: {
            patient_id: body.patient_id,
            staff_id: body.staff_id,
            appointment_date: new Date(body.appointment_date),
            appointment_time: createTimeObject(body.appointment_time),	
            end_time: createTimeObject(body.end_time),
            purpose: body.purpose,
            status: body.status,
            cancellation_reason: body.cancellation_reason,
            notes: body.notes,
            created_by: body.created_by
        }
    })

    return res.status(200).json({message: "New appointemnet has been created", newAppointment})
}

export const GetAllAppointments = async (req:Request, res:Response) => {
    //Filter by Doctor, status, date, patient, staff
    const { status, appointment_date, before, after} = req.query;

    //create a where clause
    const where: any = {};

    if(status){
        where.status = status
    }

    // Handle date filtering
    if (appointment_date) {
        // Exact date match (full day)
        const startDate = new Date(appointment_date as string);
        const endDate = new Date(appointment_date as string);
        endDate.setDate(endDate.getDate() + 1);
        
        where.appointment_date = {
            gte: startDate,
            lt: endDate
        };
    }

    // Handle appointments before a specific date
    if (before) {
        where.appointment_date = {
            ...where.appointment_date,
            lt: new Date(before as string)
        };
    }

    // Handle appointments after a specific date
    if (after) {
        where.appointment_date = {
            ...where.appointment_date,
            gt: new Date(after as string)
        };
    }


    const allAppointments = await prisma.appointments.findMany({
        where,
        orderBy: {
            appointment_date: "asc"
        }
    })
    return res.status(200).json({message: "All appointments retrieved", allAppointments})
}

export const GetSpecificAppointment = async (req:Request, res:Response) => {
    const {id} = req.params;

    if(!id){
        return res.status(400).json({
            message: "appointment ID must be provided"
        })
    }

    const specificAppointment = await prisma.appointments.findUnique({
        where: {
            id: id as string
        }
    })

    if(!specificAppointment){
        return res.status(400).json({
            message: "No Appointment was found with this ID"
        })
    }

    return res.status(200).json({
        message: "Specific Appointment",
        specificAppointment
    })
    
}

export const UpdateSpecificAppointment = async (req:Request, res:Response) => {
    const {id} = req.params;

    if(!id){
        return res.status(400).json({
            message: "appointment ID must be provided"
        })
    }

    const specificAppointment = await prisma.appointments.update({
        where: {
            id: id as string
        },
        data: req.body
    })

    if(!specificAppointment){
        return res.status(400).json({
            message: "No Appointment was found with this ID"
        })
    }

    return res.status(200).json({
        message: "This Specific Appointment has been updated",
        specificAppointment
    })
    
}

export const DeleteSpecificAppointment = async (req:Request, res:Response) => {
    const {id} = req.params;

    if(!id){
        return res.status(400).json({
            message: "appointment ID must be provided"
        })
    }

    const specificAppointment = await prisma.appointments.delete({
        where: {
            id: id as string
        }
    })

    return res.status(200).json({
        message: "This Specific Appointment has been Deleted",
        specificAppointment
    })
    
}