import { Request, Response } from "express"
import { Prisma } from "../../generated/prisma/client";
import { prisma } from "../../config/db";

export const Register = async (req:Request, res:Response) => {
    const body:Prisma.LabCreateInput = req.body;


    //create a new lab
    const newLab = await prisma.lab.create({
        data: {
            test_name: body.test_name,
            test_code: body.test_code,
            category: body.category,
            specimen_type: body.specimen_type,
            normal_range: body.normal_range,
            unit_of_measure: body.unit_of_measure,
            cost: body.cost,
            is_active: body.is_active
        }
    })

    return res.status(200).json({
        message: "New lab report has been created",
        newLab
    })
}

export const AllLabs = async (req:Request, res:Response) => {
    const {test_name, category} = req.query;

    //create my where clause
    const where: any = {};

    if(test_name){
        where.test_name = {
            contains: test_name as string,
            mode: "insensitive"
        }
    }

    if(category){
        where.category = {
            contains: category as string,
            mode: "insensitive"
        }
    }

    const allLabs = await prisma.lab.findMany({
        where
    });

    return res.status(200).json({
        message: "All Lab Test",
        TotalLabTest: allLabs.length,
        allLabs
    })
}

export const LabById = async (req:Request, res:Response) => {
    const {id} = req.params;

    const allLabs = await prisma.lab.findMany({
        where: {
            lab_test_id: id as string
        }
    });

    return res.status(200).json({
        message: "Specific Lab test",
        allLabs
    })
}

export const UpdateLabById = async (req:Request, res:Response) => {
    const {id} = req.params;

    const allLabs = await prisma.lab.update({
        where: {
            lab_test_id: id as string
        },
        data: req.body
    });

    return res.status(200).json({
        message: "Specific Lab test record has been updated",
        allLabs
    })
}

export const DeleteLabById = async (req:Request, res:Response) => {
    const {id} = req.params;

    const allLabs = await prisma.lab.delete({
        where: {
            lab_test_id: id as string
        }
    });

    return res.status(200).json({
        message: "Specific Lab test record has been deleted",
        allLabs
    })
}