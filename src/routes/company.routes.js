import { Router } from "express";
import { getAllCompanies, searchCompany } from "../controllers/company.controller.js";

const router = Router();

router.post("/", getAllCompanies);
router.post("/search/:name", searchCompany);

export default router;