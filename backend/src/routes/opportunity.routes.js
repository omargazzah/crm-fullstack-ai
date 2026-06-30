import { Router } from "express";

import {
  createOpportunity,
  deleteOpportunity,
  getOpportunity,
  listOpportunities,
  updateOpportunity
} from "../controllers/opportunity.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import {
  listOpportunitiesSchema,
  opportunitySchema,
  updateOpportunitySchema
} from "../validators/opportunity.validator.js";
import { idParamSchema } from "../validators/shared.validator.js";

const router = Router();

router.use(requireAuth);
router.get("/", validate(listOpportunitiesSchema), listOpportunities);
router.get("/:id", validate(idParamSchema), getOpportunity);
router.post("/", validate(opportunitySchema), createOpportunity);
router.put("/:id", validate(updateOpportunitySchema), updateOpportunity);
router.delete("/:id", requireRole("ADMIN"), validate(idParamSchema), deleteOpportunity);

export default router;
