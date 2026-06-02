import { NextFunction, Request, Response } from "express";
import { VerifyToken } from "../utils/token";
import { Jwt } from "jsonwebtoken";
import { prisma } from "../config/db";

declare global{
    namespace Express{
        interface Request {
            userId?: string
        }
    }
}

export const mustBeUser = async (req:Request, res:Response, next:NextFunction) => {
    try {
        // Get token from header
        const authHeader = req.headers.authorization;
        
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ 
                error: "Authentication required. Please provide a valid token." 
            });
        }

        const token = authHeader.split(' ')[1];
         const decoded = VerifyToken(token);
        
        // ✅ Now TypeScript knows decoded has the id property
        if (!decoded || !decoded.id) {
            return res.status(401).json({ error: "Invalid token" });
        }
        
        // ✅ Set userId on request
        req.userId = decoded.id
        
        next();
    } catch (error) {
            return res.status(401).json({ 
                error: "Invalid or expired token. Please login again." 
            });
        }
}

export const mustBeAdmin = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.userId;

        // ✅ Check and return immediately
        if (!userId) {
            return res.status(401).json({
                message: "Authentication required. Please provide a valid token."
            });
        }

        const adminCheck = await prisma.staff.findUnique({
            where: {
                user_id: userId
            },
            select: {
                role: true // Only select what you need
            }
        });

        // ✅ Check if staff exists AND has ADMIN role
        if (!adminCheck || adminCheck.role !== "ADMIN") {
            return res.status(403).json({
                message: "Access denied. Admin privileges required."
            });
        }

        
        // ✅ All checks passed
        next();
        
    } catch (error) {
        console.error("Admin middleware error:", error);
        return res.status(500).json({
            message: "Internal server error during authorization"
        });
    }
};