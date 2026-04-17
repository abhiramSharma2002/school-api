import { Request, Response, NextFunction } from "express";
import * as schoolService from "../services/school.service";
import { logger } from "../utils/logger";

export const addSchool = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    logger.info("AddSchool API hit", req.body);

    const result = await schoolService.addSchool(req.body);

    logger.info("School added successfully", result);

    res.status(201).json({
      message: "School added",
      id: result.insertId,
    });
  } catch (err) {
    logger.error("Error in addSchool", err);
    next(err);
  }
};

export const listSchools = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    logger.info("ListSchools API hit", req.query);

    const { latitude, longitude } = req.query;

    const schools = await schoolService.listSchools(
      Number(latitude),
      Number(longitude)
    );

    res.json(schools);
  } catch (err) {
    logger.error("Error in listSchools", err);
    next(err);
  }
};