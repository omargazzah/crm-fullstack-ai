import { Router } from "express";

import {
  createCompany,
  deleteCompany,
  getCompany,
  listCompanies,
  updateCompany
} from "../controllers/company.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { companySchema, listCompaniesSchema, updateCompanySchema } from "../validators/company.validator.js";
import { idParamSchema } from "../validators/shared.validator.js";

const router = Router();

router.use(requireAuth);
router.get("/", validate(listCompaniesSchema), listCompanies);
router.get("/:id", validate(idParamSchema), getCompany);
router.post("/", validate(companySchema), createCompany);
router.put("/:id", validate(updateCompanySchema), updateCompany);
router.delete("/:id", requireRole("ADMIN"), validate(idParamSchema), deleteCompany);

export default router;
