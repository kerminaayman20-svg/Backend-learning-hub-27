import { Request, Response } from "express";
import Treasure from "../models/user.model";
// Done
export const getAllTreasures = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read optional req.query.category
  // TODO: build filter; Treasure.find(filter)
  // TODO: 200 { message, treasures }
  try {
    const filter: Record<string, unknown> = {};

    const category =
      typeof req.query.category === "string"
        ? req.query.category.trim()
        : undefined; // gebtha mn AI 3shan msh fahma a3mel ehh :)

    if (category) {
      filter.category = category;
    }

    const treasures = await Treasure.find(filter);

    return res.status(200).json({
      message: "Treasures fetched successfully",
      treasures,
    });
  }catch{
    return res.status(500).json({
      message:"Internal server error",
    });
  }
  throw new Error("Not implemented");
};

export const createTreasure = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read name, category, value, description from req.body
  // TODO: Treasure.create(...)
  // TODO: 201 { message, treasure }
  // TODO: wrap in try/catch -> 500
  try{
    const {name,category,value,description}=req.body;
    const newTreasure=Treasure.create({
      name,
      category,
      value,
      description
    });
    return res.status(201).jon({
      mesaage:"Treasure created successfully",
      newTreasure,
    });
  }catch{
    return res.status(500).json({
      message:"Internal server error",
    });
  }
  throw new Error("Not implemented");
};

// BONUS
export const getTreasureById = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read req.params.id, Treasure.findById
  // TODO: not found -> 404
  // TODO: 200 { treasure }
  try{
    const treasureId=req.params.id;
    const treasure=await Treasure.findById(treasureId);
    if(!treasure){
      return res.status(404).json({
        message:"Treasure Not found",
      });
    }
    return res.status(200).json({
      treasure,
    });

  }catch{
    return res.status(500).json({
      message:"Internal server error",
    });
  }
  throw new Error("Not implemented");
};
