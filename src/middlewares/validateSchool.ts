import { Request, Response, NextFunction } from "express";

export const validateSchool = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { name, address, latitude, longitude } = req.body;

  if (!name || !address || latitude == null || longitude == null) {
    return res.status(400).json({ message: "All fields required" });
  }

  if (isNaN(latitude) || isNaN(longitude)) {
    return res.status(400).json({ message: "Invalid coordinates" });
  }

  next(); 
};

export const validateCoordinates = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { latitude, longitude } = req.query;

  if (!latitude || !longitude) {
    return res.status(400).json({ message: "Coordinates required" });
  }

  if (isNaN(Number(latitude)) || isNaN(Number(longitude))) {
    return res.status(400).json({ message: "Invalid coordinates" });
  }

  next();
};