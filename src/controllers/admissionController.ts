import { Request, Response } from "express";
import { Prisma } from "../generated/prisma/client"
import { prisma } from "../config/db";

export const Register = async (req:Request, res:Response) => {
    const body = req.body;

    //create a new admission
    const newAdmission = await prisma.admissions.create({
        data: {
            patient_id: body.patient_id,
            admitting_doctor_id: body.admitting_doctor_id,
            admission_date: new Date(body.admission_date),
            discharge_date: new Date(body.discharge_date),
            admission_type: body.admission_type,
            room_number: body.room_number,
            bed_number: body.bed_number,
            ward_name: body.ward_name,
            diagnosis_at_admission: body.diagnosis_at_admission,
            discharge_summary: body.discharge_summary,
            discharge_condition: body.discharge_condition,
            attending_nurse_id: body.attending_nurse_id,
            is_active: body.is_active
        }
    })
    
    return res.status(200).json({
        message: "An patient has been admitted",
        newAdmission
    })
}

// GET single admission by ID
export const GetAdmissionById = async (req: Request, res: Response) => {
    const { id } = req.params;

    if (!id) {
        return res.status(400).json({ message: "Admission ID is required" });
    }

    const admission = await prisma.admissions.findUnique({
        where: {
            admission_id: id as string
        }
    });

    if (!admission) {
        return res.status(404).json({ message: "Admission record not found" });
    }

    return res.status(200).json({
        message: "Admission record found",
        admission
    });
};

// GET all admissions with filters
export const GetAllAdmissions = async (req: Request, res: Response) => {
    const { is_active, admission_type, patient_id, from_date, to_date } = req.query;

    const where: any = {};

    if (is_active !== undefined) {
        where.is_active = is_active === 'true';
    }

    if (admission_type) {
        where.admission_type = admission_type;
    }

    if (patient_id) {
        where.patient_id = patient_id as string;
    }

    if (from_date || to_date) {
        where.admission_date = {};
        if (from_date) {
            where.admission_date.gte = new Date(from_date as string);
        }
        if (to_date) {
            where.admission_date.lte = new Date(to_date as string);
        }
    }

    const admissions = await prisma.admissions.findMany({
        where,
        orderBy: {
            admission_date: 'desc'
        }
    });

    return res.status(200).json({
        message: "All admission records retrieved",
        totalAdmissions: admissions.length,
        admissions
    });
};

// UPDATE admission by ID
export const UpdateAdmission = async (req: Request, res: Response) => {
    const { id } = req.params;
    const body = req.body;

    if (!id) {
        return res.status(400).json({ message: "Admission ID is required" });
    }

    // Check if admission exists
    const existingAdmission = await prisma.admissions.findUnique({
        where: { admission_id: id as string }
    });

    if (!existingAdmission) {
        return res.status(404).json({ message: "Admission record not found" });
    }

    // Format dates if provided
    const updateData: any = { ...body };
    if (body.admission_date) {
        updateData.admission_date = new Date(body.admission_date);
    }
    if (body.discharge_date) {
        updateData.discharge_date = new Date(body.discharge_date);
    }

    const updatedAdmission = await prisma.admissions.update({
        where: { admission_id: id as string },
        data: updateData
    });

    return res.status(200).json({
        message: "Admission record updated successfully",
        updatedAdmission
    });
};

// DELETE admission by ID
export const DeleteAdmission = async (req: Request, res: Response) => {
    const { id } = req.params;

    if (!id) {
        return res.status(400).json({ message: "Admission ID is required" });
    }

    // Check if admission exists
    const existingAdmission = await prisma.admissions.findUnique({
        where: { admission_id: id as string }
    });

    if (!existingAdmission) {
        return res.status(404).json({ message: "Admission record not found" });
    }

    const deletedAdmission = await prisma.admissions.delete({
        where: { admission_id: id as string }
    });

    return res.status(200).json({
        message: "Admission record deleted successfully",
        deletedAdmission
    });
};