import { Request, Response } from "express";
import { User } from "../models/user.model";
import bcrybt from "bcrypt";
import jwt from "jsonwebtoken";
import {generateToken, TokenPayload} from "../utils/token";
// Done
export const register = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read name, email, password from req.body
  // TODO: missing fields -> 400
  // TODO: email already exists -> 400
  // TODO: hash password with bcrypt (10 rounds)
  // TODO: User.create(...)
  // TODO: 201 { message: "User registered successfully" }
  // TODO: wrap in try/catch -> 500

  try{
    const {name,email,password}=req.body;
    if(!name||!email||!password){
      return res.status(400).json({
        message:"Missing fields",
      });
    }
    const emailExist= await User.findOne({email:email});
    if(emailExist){
      return res.status(400).json({
        message:"This email already exist",
      });
    }
    const hashedPassword=await bcrybt.hash(password,10);
    const newUser=await User.create({
      email,
      name,
      password:hashedPassword,
    });
    return res.status(201).json({
      message:"User registered successfully",
      data:newUser.name,
    });

  }catch{
    return res.status(500).json({
      message:"Internal server error",
    });
  }
  throw new Error("Not implemented");
};

export const login = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read email, password from req.body
  // TODO: find user by email; not found -> 401 "Invalid credentials"
  // TODO: bcrypt.compare; mismatch -> 401 "Invalid credentials"
  // TODO: generateToken({ id, email, role })
  // TODO: 200 { token }
  // TODO: wrap in try/catch -> 500
  try{
    const {email,name,password}=req.body;
    const user=await User.findOne({email:email});
    if(!user){
      return res.status(401).json({
        message:"Invalid credentials",
      });
    }
    const isMatch=bcrybt.compare(password,user.password);
    if(!isMatch){
      return res.status(401).json({
        message:"Invalid credentials",
      });
    }
    const maxAge=60*60;
    const payload:TokenPayload={id:user._id,email:user.email,role:user.role};
    const token=generateToken(payload);
    res.cookie("token",token,{
      httpOnly:true,
      maxAge:maxAge*1000
    });
    return res.status(200).json({
      message:"Login successfully"
    });
  }
  catch{
    return res.status(500).json({
      message:"Internal server error",
    });
  }
  throw new Error("Not implemented");
};
