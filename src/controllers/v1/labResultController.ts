import { Request, Response } from "express";
import { prisma } from "../../config/db";

export const Register = async (req:Request, res:Response) => {
    const body = req.body;
    
    //Create a new lab result 
    const newResult = await prisma.labResult.create({
        data: {
            lab_conducted_test_id: body.lab_conducted_test_id,
            patient_id: body.patient_id,
            ordered_by_staff_id: body.ordered_by_staff_id,
            performed_by_staff_id: body.performed_by_staff_id,
            order_date: new Date(body.order_date),
            collection_date: new Date(body.collection_date),
            result_date: new Date(body.result_date),
            result_value: body.result_value,
            result_text: body.result_text,
            flag: body.flag,
            reference_range: body.reference_range,
            comments: body.comments,
            status: body.status,
            attachment_url: body.attachment_url 
        }
    })
    
    return res.status(200).json({
        message: "Result has been created",
        newResult
    })
}

export const AllLabResults = async (req:Request, res:Response) => {
    const allResults = await prisma.labResult.findMany();
    return res.status(200).json({
        message: "All Lab Results",
        allResults
    })
}

export const GetResultById = async (req:Request, res:Response) => {
    const {id} = req.params;

    if(!id){
        return res.status(400).json({
            message: "Result ID is needed"
        })
    }

    const allResult = await prisma.labResult.findUnique({
        where: {
            result_id: id as string
        }
    });


    return res.status(200).json({
        message: "Lab Result found successfully",
        allResult
    })
}

export const GetPatientResultById = async (req:Request, res:Response) => {
    const {id} = req.params;

    if(!id){
        return res.status(400).json({
            message: "Patient ID is needed"
        })
    }

    const patientResults = await prisma.labResult.findMany({
        where: {
            patient_id: id as string
        },
        include: {
            lab: true,
            patient: true,
            ordered_by: true,
            performed_by: true
        }
    });

    if(!patientResults){
        return res.status(404).json({
            message: "No Lab Results found for this patient"
        })
    }

    return res.status(200).json({
        message: "Patient Lab Results found successfully",
        patientResults
    })
}

export const UpdateLabResult = async (req:Request, res:Response) => {
    const {id} = req.params;

    if(!id){
        return res.status(400).json({
            message: "Result ID is needed"
        })
    }

    const allResults = await prisma.labResult.update({
        where: {
            result_id: id as string
        },
        data: req.body
    });


    return res.status(200).json({
        message: "Lab Result updated successfully",
        allResults
    })
}

export const DeleteLabResult = async (req:Request, res:Response) => {
    const {id} = req.params;

    if(!id){
        return res.status(400).json({
            message: "Result ID is needed"
        })
    }

    const allResult = await prisma.labResult.delete({
        where: {
            result_id: id as string
        }
    });


    return res.status(200).json({
        message: "Lab Result deleted successfully",
        allResult
    })
}