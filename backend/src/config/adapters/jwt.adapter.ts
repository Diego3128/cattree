import jwt, { JsonWebTokenError, TokenExpiredError } from "jsonwebtoken";

import { environments } from "../envs/environments";

interface JWTPayload {
  id: string;
}

export class JWTAdapter {
  static generateJWT = (payload: JWTPayload) => {
    return jwt.sign(payload, environments.JWT_SECRET, { expiresIn: "15min" });
  };

  static verifyJWT = (
    token: string,
  ): {
    success: boolean;
    message?: string;
    payload?: JWTPayload;
    status: number;
  } => {
    try {
      const result = jwt.verify(token, environments.JWT_SECRET);
      return {
        success: true,
        payload: result as JWTPayload,
        status: 200,
      };
    } catch (error) {
      if (error instanceof TokenExpiredError) {
        return {
          success: false,
          message: "Token has expired.",
          status: 401,
        };
      }

      if (error instanceof JsonWebTokenError) {
        return {
          success: false,
          message: "Invalid token.",
          status: 401,
        };
      }

      return {
        success: false,
        message: "Internal server error during verification.",
        status: 500, 
      };
    }
  };
}
