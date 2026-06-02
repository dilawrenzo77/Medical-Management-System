import { Request, Response } from "express";
import { prisma } from "../../config/db";

export const GetAnalytics = {
    getBasicStats: async (req:Request, res:Response) => {
        try {
            //Get all the basics stats(mostly involving counts)
            const [
                total_patients,
                total_staff,
                total_users,
                total_departments,
                total_admissions, 
                total_appointments
            ] = await Promise.all([
                prisma.patient.count(),
                prisma.staff.count(),
                prisma.user.count(),
                prisma.department.count(),
                prisma.admissions.count(),
                prisma.appointments.count(),
            ])

            const analytics = {
                Total_patients_registered: total_patients,
                Total_registered_staff: total_staff,
                Total_registered_users: total_users,
                Total_registered_departments: total_departments,
                Total_admissions: total_admissions,
                Total_Appointments: total_appointments
            }

            return res.status(400).json({
                mesage: "error Loading Basic stats",
                data: analytics
            });
        } catch (error) {
            return res.status(400).json({
                mesage: "error Loading Basic stats",
                error
            });
        }
    },

    getStaffStats: async (req:Request, res:Response) => {
        try {
            const [
                total_male,
                total_female,
                total_active
            ] = await Promise.all([
                prisma.staff.count({
                    where: {
                        gender: "MALE"
                    }
                }),
                prisma.staff.count({
                    where: {
                        gender: "FEMALE"
                    }
                }),
                prisma.staff.count({
                    where: {
                        isActive: true
                    }
                }),
            ]);
            const analytics = {
                Total_Male_Staff: total_male,
                Total_Female_Staff: total_female,
                Total_Active_staff: total_active
            };

            return res.status(200).json({
                message: "All Staff analytic data",
                analytics
            })

        } catch (error) {
            return res.status(400).json({
                message: "error loading staff analytics",
                error
            })
        }
    },

    getDepartmentalStats: async (req:Request, res:Response) => {
        try {
            const [
                total_departments,
                no_of_staff_per_department
            ] = await Promise.all([
                prisma.department.count(),
                prisma.department.findMany({
                    select: {
                        department_name: true,
                        _count: {
                            select: {
                                staff: true  // Counts all staff in this department
                            }
                        }
                    }
                })
            ]);
            const analytics = {
                Total_Departments: total_departments,
                Number_of_Staff_Per_Department: no_of_staff_per_department
            };

            return res.status(200).json({
                message: "All Departmental analytic data",
                analytics
            })

        } catch (error) {
            return res.status(400).json({
                message: "error loading Departmental analytics",
                error
            })
        }
    },

    getPatientStats: async (req:Request, res:Response) => {
        try {
            const [
                total_patients,
                blood_type_raw,
            ] = await Promise.all([
                prisma.patient.count(),
                prisma.patient.groupBy({
                    by:["blood_type"],
                    _count: {
                        blood_type: true
                    },
                    orderBy: {
                        blood_type: 'asc'
                    }
                })
            ]);

            // Transform to cleaner format
            const blood_type_data = blood_type_raw.map(item => ({
                blood_type: item.blood_type || 'Unknown',
                count: item._count.blood_type,
                percentage: ((item._count.blood_type / total_patients) * 100).toFixed(2)
            }));

            // Find the highest (most common blood type)
            const highest = blood_type_data.reduce((max, current) => 
                current.count > max.count ? current : max
            , blood_type_data[0]);

            const analytics = {
                Total_patients: total_patients,
                No_of_patients_per_blood_type: blood_type_data,
                Highest_blood_type: highest
            };

            return res.status(200).json({
                message: "All Patient analytic data",
                analytics
            })

        } catch (error) {
            return res.status(400).json({
                message: "error loading Patient analytics",
                error
            })
        }
    },

    // getStaffStats: async (req:Request, res:Response) => {
    //     try {
    //         const [] = await Promise.all([]);
    //         const analytics = ;

    //         return res.status(200).json({
    //             message: "All Staff analytic data",
    //             analytics
    //         })

    //     } catch (error) {
    //         return res.status(400).json({
    //             message: "error loading staff analytics",
    //             error
    //         })
    //     }
    // },

    // getStaffStats: async (req:Request, res:Response) => {
    //     try {
    //         const [] = await Promise.all([]);
    //         const analytics = ;

    //         return res.status(200).json({
    //             message: "All Staff analytic data",
    //             analytics
    //         })

    //     } catch (error) {
    //         return res.status(400).json({
    //             message: "error loading staff analytics",
    //             error
    //         })
    //     }
    // },


    // getStaffStats: async (req:Request, res:Response) => {
    //     try {
    //         const [] = await Promise.all([]);
    //         const analytics = ;

    //         return res.status(200).json({
    //             message: "All Staff analytic data",
    //             analytics
    //         })

    //     } catch (error) {
    //         return res.status(400).json({
    //             message: "error loading staff analytics",
    //             error
    //         })
    //     }
    // },

    // getStaffStats: async (req:Request, res:Response) => {
    //     try {
    //         const [] = await Promise.all([]);
    //         const analytics = ;

    //         return res.status(200).json({
    //             message: "All Staff analytic data",
    //             analytics
    //         })

    //     } catch (error) {
    //         return res.status(400).json({
    //             message: "error loading staff analytics",
    //             error
    //         })
    //     }
    // }

}