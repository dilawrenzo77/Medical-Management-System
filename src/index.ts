import express, { Request, Response } from "express";
import cors from "cors"
import { Server } from "http";
import { connectDB, disconnectDB } from "./config/db";
import AuthRouter from "./routes/auth.Route";
import StaffRouter from "./routes/staff.Route"
import DepartmentRouter from "./routes/department.Route"
import PatientRouter from "./routes/patient.Route"
import AppointmentRouter from "./routes/appointment.Route"
import AdmissionRouter from "./routes/admission.Route"
import LabRouter from "./routes/lab.Route"
import LabResultRouter from "./routes/labResult.Route"
import PrescriptionRouter from "./routes/prescription.Route"
import AnalyticsRouter from "./routes/analytics.Route";
import * as dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './swagger';

//version Imports 
import AuthRouterv1 from "./routes/v1/auth.Route";
import StaffRouterv1 from "./routes/v1/staff.Route"
import DepartmentRouterv1 from "./routes/v1/department.Route"
import PatientRouterv1 from "./routes/v1/patient.Route"
import AppointmentRouterv1 from "./routes/v1/appointment.Route"
import AdmissionRouterv1 from "./routes/v1/admission.Route"
import LabRouterv1 from "./routes/v1/lab.Route"
import LabResultRouterv1 from "./routes/v1/labResult.Route"
import PrescriptionRouterv1 from "./routes/v1/prescription.Route"
import AnalyticsRouterv1 from "./routes/v1/analytics.Route";

connectDB();
dotenv.config();
const app = express();
const PORT = process.env.PORT;
let server:Server;

app.use(cors());
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/openapi.json', (req, res) => res.json(swaggerSpec));

app.use("/api/auth",AuthRouter);
app.use("/api/staff",StaffRouter);
app.use("/api/department",DepartmentRouter);
app.use("/api/patient",PatientRouter);
app.use("/api/appointment",AppointmentRouter);
app.use("/api/admission",AdmissionRouter);
app.use("/api/lab",LabRouter);
app.use("/api/labResult",LabResultRouter);
app.use("/api/prescription",PrescriptionRouter);
app.use("/api/analytics", AnalyticsRouter);

//Versioning
app.use("/api/v1/auth",AuthRouterv1);
app.use("/api/v1/staff",StaffRouterv1);
app.use("/api/v1/department",DepartmentRouterv1);
app.use("/api/v1/patient",PatientRouterv1);
app.use("/api/v1/appointment",AppointmentRouterv1);
app.use("/api/v1/admission",AdmissionRouterv1);
app.use("/api/v1/lab",LabRouterv1);
app.use("/api/v1/labResult",LabResultRouterv1);
app.use("/api/v1/prescription",PrescriptionRouterv1);
app.use("/api/v1/analytics", AnalyticsRouterv1);

app.get("/health", (req:Request, res:Response) =>{
    return res.status(200).json({
        status: "ok",
        uptime: process.uptime(),
        timeStamp: Date.now()
    })
})


const start = async() => {
    try {
        server = app.listen(PORT, ()=>{
            console.log(`server running on port ${PORT}`);
        })
    } catch (error) {
        console.log("error starting the server", error);
    }
}
start();

//handle unhandled promise rejection
process.on("unhandledRejection", (err) =>{
    console.error("unhandled rejection",err);
    server.close(async () =>{
        await disconnectDB();
        process.exit(1);
    })
})

//handle uncaught exceptions
process.on("uncaughtException", async (err) =>{
    console.error("uncaughtException",err);
    await disconnectDB();
    process.exit(1);
})


//graceful shutdown
process.on("SIGTERM", (err) =>{
    console.error("SIGTERM recieved, shutting down gracefully",err);
    server.close(async () =>{
        await disconnectDB();
        process.exit(1);
    })
});