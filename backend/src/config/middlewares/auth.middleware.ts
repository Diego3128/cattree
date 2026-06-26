import { Request, Response, NextFunction } from 'express';
import { JWTAdapter } from "../adapters/jwt.adapter";
import { User } from "../../models/User.model";
import { UserResponseDto } from '../../dtos/auth/user-response.dto';
import { AuthenticatedRequest } from '../types/express';

// declare global {
//     namespace Express{
//         interface Request {
//             user?: UserResponseDto;
//         }
//     }
// }

export class Auth{
      static checkAuthToken = async (req: Request, res: Response, next: NextFunction) => {
        const bearer = req.headers.authorization;
        if (!bearer) {
          const error = new Error("No authorization header. Not authorized.");
          return res.status(401).json({ error: error.message });
        }
    
        const token = bearer.split(" ").at(1);
    
        if (!token) {
          const error = new Error("No authorization token. Not authorized.");
          return res.status(401).json({ error: error.message });
        }
    
        const result = JWTAdapter.verifyJWT(token);
    
        //return invalid token verification error
        if (!result.success) return res.status(result.status).json(result);
    
        const user = await User.findById(result.payload.id).select("name handle email",);
    
        //user not dound
        if (!user) {
          const error = new Error("User not found.");
          return res.status(404).json({ error: error.message });
        }
        const formattedUser = UserResponseDto.fromModel(user);
        // return res.status(200).json({user: formattedUser});
        (req as AuthenticatedRequest).user = formattedUser;
        next();
      };
}