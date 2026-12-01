import { Request, Response, NextFunction } from "express";
import { TokenPayload } from "../utils/token";
import jwt from "jsonwebtoken";
import {verifyToken} from "../utils/token";
// Done
export const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
    
  try{
    const token=req.cookies.token;
    if(!token){
      return res.status(401).json({
        message:"No token provided",
      });
    }
    const decoded=verifyToken(token);
    req.user=decoded;
    next();
  }catch{
    return res.status(401).json({
      message:"Invalid token",
    });
  }
  // TODO: read "Authorization: Bearer <token>" header
  // TODO: no header -> 401 { message: "No token provided" }
  // TODO: verify the token; invalid/expired -> 401
  // TODO: attach decoded payload to req.user, then next()
  throw new Error("Not implemented");
};




// BONUS
export const requireRole = (role: string) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    // TODO: if req.user.role !== role -> 403 { message: "Forbidden" }
    // TODO: otherwise next()
    throw new Error("Not implemented");
  };
};
