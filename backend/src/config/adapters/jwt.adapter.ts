import jwt from "jsonwebtoken";

import { environments } from "../envs/environments";

interface JWTPayload {
    id: string;
}

export class JWTAdapter{
    static generateJWT = (payload: JWTPayload)=> {
        return jwt.sign(payload, environments.JWT_SECRET , {expiresIn: '15min'})
    }
}