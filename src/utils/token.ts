import jwt from "jsonwebtoken";

export const GenerateToken = async (userId: string) => {

    const payload = { id: userId }
    // console.log( process.env.JWT_SECRET );
    // console.log(process.env.JWT_EXPIRE_IN );
    const token = jwt.sign(
    payload,
    process.env.JWT_SECRET!,
    { 
        expiresIn: process.env.JWT_EXPIRE_IN || '24h' 
    } as jwt.SignOptions
    );

    return token

}

export const VerifyToken = (token: string) => {
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET!);
        
        // Type guard to check if decoded is an object with id property
        if (typeof decoded === 'object' && decoded !== null && 'id' in decoded) {
            return { id: decoded.id as string };
        }
        
        return null;
    } catch (error) {
        return null;
    }
};
