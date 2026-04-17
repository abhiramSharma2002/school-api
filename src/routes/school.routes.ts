import { Router } from "express";
import { addSchool, listSchools } from "../controllers/school.controller";
import { validateSchool, validateCoordinates } from "../middlewares/validateSchool";

const router = Router();

router.post("/addSchool", validateSchool, addSchool);
router.get("/listSchools", validateCoordinates, listSchools);

export default router;