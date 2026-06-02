import { Request, Response } from "express";
import { Prisma } from "../../generated/prisma/client";
import { prisma } from "../../config/db";

export const Register  = async (req:Request, res:Response) => {
    const body:Prisma.PatientCreateInput = req.body;

    //Check if patient exists 
    const patientExists = await prisma.patient.findUnique({
        where: {
            id: body.id
        }
    })

    if(patientExists){
        return res.status(400).json({message: "This patient is already registered"})
    }

    //get the physician for the patient by ID
    const physician = body.primary_care_physician_id && await prisma.staff.findUnique({
        where: {
            id: body.primary_care_physician_id
        }
    })

    if(!physician){
        return res.status(404).json({message: "no physician found for the patient"})
    }

    // create New Patient 
    const newPatient =  await prisma.patient.create({
        data: {
            first_name: body.first_name,
            last_name: body.last_name,
            date_of_birth: new Date(body.date_of_birth),
            gender: body.gender,
            blood_type: body.blood_type,
            marital_status: body.marital_status,
            primary_phone: body.primary_phone,
            secondary_phone: body.secondary_phone,
            email: body.email,
            address_line1: body.address_line1,
            city: body.city,
            state: body.state,
            postal_code: body.postal_code,
            country: body.country,
            emergency_contact_name: body.emergency_contact_name,
            emergency_contact_phone: body.emergency_contact_phone,
            insurance_provider: body.insurance_provider,
            insurance_policy_number: body.insurance_policy_number,
            primary_care_physician_id: physician.id,
            primary_care_physician_name: physician.first_name + " " + physician.last_name,
            registration_date: new Date(body.registration_date)
        }
    })

    return res.status(200).json({message: "New Patient has been registered", newPatient})
}

export const AllPatients = async (req:Request, res:Response) => {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const name = req.query.last_name as string;
    const status = req.query.marital_status as string;
    const blood_type = req.query.blood_type as string;
    const gender = req.query.gender as string;

    // Calculate offset for pagination
    const skip = (page - 1) * limit;

    //Build the where clause for filtering
    const where: any = {};

    if (name) {
            where.last_name = {
                contains: name,
                mode: 'insensitive'
            };
    }

    // Filter by status
    if (status) {
        where.marital_status = {
            contains: status,
            mode: 'insensitive'
        };
    }

    //filter by blood type
    if(blood_type){
        where.blood_type = {
            contains: blood_type,
            mode: 'insensitive'
        };
    }

    //filter by Gender
    if(gender){
        where.gender = {
            contains: gender,
            mode: 'insensitive'
        }
    }


    // Get paginated and filtered patients
    const patients = await prisma.patient.findMany({
        where,
        skip,
        take: limit
        });
    const totalPatients = patients.length;

    // Calculate pagination metadata
    const totalPages = Math.ceil(totalPatients / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;


    return res.status(200).json({
        message: "All Patients",
        patients,
        pagination: {
            currentPage: page,
            totalPages,
            totalItems: totalPatients,
            itemsPerPage: limit,
            hasNextPage,
            hasPrevPage
        }
    });
}

export const GetPatientById = async (req:Request, res:Response) => {
    const {id} = req.params;

    const patient = await prisma.patient.findUnique({
        where: {
            id: id as string
        }
    })
    if(!patient){
        return res.status(404).json({message: "Patient not found"})
    }
    return res.status(200).json({message: "Patient found", patient})
}

export const UpdatePatientById = async (req:Request, res:Response) => {
    const {id} = req.params;
    const body = req.body;

    const patient = await prisma.patient.findUnique({
        where: {
            id: id as string
        }
    })
    if(!patient){
        return res.status(404).json({message: "Patient not found"})
    }

    const updatedPatient = await prisma.patient.update({
        where: {
            id: id as string
        },
        data: body
    })
    return res.status(200).json({message: "Patient updated", patient: updatedPatient})
}

export const GetPatientsAppointments = async (req:Request, res:Response) => {
    const {id} = req.params;

    const patient = await prisma.patient.findUnique({
        where: {
            id: id as string
        }
    })
    if(!patient){
        return res.status(404).json({message: "Patient not found"})
    }

    const Appiontments = await prisma.appointments.findMany({
        where: {
            patient_id: id as string 
        }
    })
    return res.status(200).json({message: "Patient's Appointments", Appiontments})
}

export const GetPatientsPrescriptions = async (req:Request, res:Response) => {
    const {id} = req.params;

    const patient = await prisma.patient.findUnique({
        where: {
            id: id as string
        }
    })
    if(!patient){
        return res.status(404).json({message: "Patient not found"})
    }

    const Prescriptions = await prisma.prescription.findMany({
        where: {
            patient_id: id as string 
        }
    })
    return res.status(200).json({message: "Patient's Prescriptions", Prescriptions})
}

export const DeletePatientById = async (req:Request, res:Response) => {
    const {id} = req.params;

    const patient = await prisma.patient.findUnique({
        where: {
            id: id as string
        }
    })
    if(!patient){
        return res.status(404).json({message: "Patient not found"})
    }

    const deletedPatient = await prisma.patient.delete({
        where: {
            id: id as string
        }
    })
    return res.status(200).json({message: "Patient deleted", patient: deletedPatient})
}