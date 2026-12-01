import { Request, Response, NextFunction } from "express";
// Done
export const validateTreasure = (req: Request, res: Response, next: NextFunction): void => {
  // TODO: check name (string), category (string), value (number) exist and have the right types
  try{
    const {name,category,value}=req.body;
    if(!name||typeof name !=="string"||!category||typeof category!=="string"||!value||typeof value!=="number"){
      return res.status(400).json({
        message:"Invalid treasure data",
      });
    }
    next();
  }catch{
    return res.status(500).json({
      error:"Internal server error",
    });
  }
  // TODO: if invalid -> 400 { message: "Invalid treasure data" }
  // TODO: otherwise next()
  throw new Error("Not implemented");
};
