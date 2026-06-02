import { Request, Response } from "express"
import { prisma } from "../../config/db";
import { Prisma } from "../../generated/prisma/client";
import bcrypt from "bcryptjs";
import { GenerateToken } from "../../utils/token";

export const Register = async (req:Request, res:Response) => {
    const body:Prisma.UserCreateInput = req.body;
    const { email, password } = body;

    // Add validation
    if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required" });
    }

    //check if user Exists
    const userExists  = await prisma.user.findUnique({
        where: { email: email }
    })

    if(userExists){
        return res.status(409).json("userExists, yes it does")
    }

    //hashPassword
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);

    
    const newUser = await prisma.user.create({
        data: {
            id: req.userId,
            email: email,
            password: hashPassword
        }
    })

    return res.status(200).json({status: "OK", newUser: {email}});
}

export const Login = async (req:Request, res:Response) => {
    const body = req.body;
    const {email, password} = body;


    if(!email || !password){
        return res.status(400).json({ error: "Email and password are required" });
    }

    //validate password
    const userExists = await prisma.user.findUnique({
        where: {email}
    })

    const isPasswordValid = userExists ? await bcrypt.compare(password, userExists.password) : false;

    if(!isPasswordValid){
        return res.status(401).json({ error: "Invalid credentials" });
    }

    // Generate Token 
    const token = await GenerateToken(userExists?.id as string);



    return res.status(200).json({message: "User Logged In", UserToken: token})
}

export const Logout = async (req:Request, res:Response) => {
    
}

export const User = async (req:Request, res:Response) => {
    //Get user from database
    const user = await prisma.user.findUnique({
        where: {id: req.userId as string}
    })

    return res.status(200).json({
        message: "This is the user profile",
        user: {
            email: user?.email
        }
    });
}

export const UpdateUser = async (req:Request, res:Response) => {
    const body:Prisma.UserUpdateInput = req.body;

    //Get user from database
    const user = await prisma.user.findUnique({
        where: {id: req.userId as string}
    })

    if(!user){
        return res.status(404).json({ error: "User not found!" });
    }

    //if you want to update the password, hash it before updating
    if(body.password){
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(body.password as string, salt);
        body.password = hashPassword;
    }

    const updatedUser = await prisma.user.update({
        where: {id: req.userId as string},
        data: body
    })

    return res.status(200).json({
        message: "User updated successfully",
        user: {
            email: updatedUser.email
        }
    });

}

export const AllUsers = async (req:Request, res:Response) => {
    const users = await prisma.user.findMany({
        select: {
            email: true
        }
    })

    return res.status(200).json({
        message: "All users retrieved successfully",
        users
    });
}