import { Request, Response } from "express";
import { Prisma } from "../../generated/prisma/client";
import { prisma } from "../../config/db";

export const Register = async (req:Request, res:Response) => {
    const body = req.body;

    //create new Prescription
    const newPrescription = await prisma.prescription.create({
        data: {
            patient_id: body.patient_id,
            prescribed_by_staff_id: body.prescribed_by_staff_id,
            medication_name: body.medication_name,
            generic_name: body.generic_name,
            dosage: body.dosage,
            frequency: body.frequency,
            route: body.route,
            duration_days: body.duration_days,	
            quantity: body.quantity,
            refills_allowed: body.refills_allowed,
            instructions: body.instructions,
            prescription_date: new Date(body.prescription_date),	
            start_date: new Date(body.start_date),
            end_date: new Date(body.end_date),
            pharmacy_name: body.pharmacy_name,
            status: body.status,
            filled_by_pharmacy: body.filled_by_pharmacy
        }
    })

    return res.status(200).json({
        mesaage: "A new Prescription has been Issued",
        newPrescription
    })
}

export const AllPrescriptions = async (req:Request, res:Response) => {
    const {status, route, pharmacy_name} = req.query;

    //create our where clause
    const where: any = {};

    if(status){
        where.status = status;
    }

    if(route){
        where.route = {
            contains: route as string,
            mode: "insensitive"
        }
    }

    if(pharmacy_name){
        where.pharmacy_name = {
            contains: pharmacy_name as string,
            mode: "insensitive"
        };
    }

    const allPrescriptions = await prisma.prescription.findMany({
        where
    });

    return res.status(200).json({
        message: "All prescriptions",
        allPrescriptions
    })
}

export const SpecificPrescription = async (req:Request, res:Response) => {
    const { id } = req.params;

    const prescription = await prisma.prescription.findUnique({
        where: {
            prescription_id: id as string
        }
    });

    if(!prescription){
        return res.status(400).json({
            message: "Prescription not found"
        })
    }

    return res.status(200).json({
        message: "Specific prescription",
        prescription
    })
}

export const UpdatePrescription = async (req:Request, res:Response) => {
    const { id } = req.params;

    const prescription = await prisma.prescription.update({
        where: {
            prescription_id: id as string
        },
        data: req.body
    });

    if(!prescription){
        return res.status(400).json({
            message: "Prescription not found"
        })
    }

    return res.status(200).json({
        message: "Specific prescription updated succesfully",
        prescription
    })
}

export const DeletePrescription = async (req:Request, res:Response) => {
    const { id } = req.params;

    const prescription = await prisma.prescription.delete({
        where: {
            prescription_id: id as string
        }
    });

    if(!prescription){
        return res.status(400).json({
            message: "Prescription not found"
        })
    }

    return res.status(200).json({
        message: "Specific prescription deleted succesfully",
        prescription
    })
}