
import jwt from 'jsonwebtoken'
const JWTSECRET = process.env.JWT_SECRET as string;

export const signToken = (payload: any) => {
    return jwt.sign(payload, JWTSECRET, { expiresIn: "1d" });
}

export const verifyToken = (token: string) => {
    return jwt.verify(token, JWTSECRET);
}

