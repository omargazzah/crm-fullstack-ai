import { Router } from "express";

import {
  createContact,
  deleteContact,
  getContact,
  listContacts,
  updateContact
} from "../controllers/contact.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { contactSchema, listContactsSchema, updateContactSchema } from "../validators/contact.validator.js";
import { idParamSchema } from "../validators/shared.validator.js";

const router = Router();

router.use(requireAuth);
router.get("/", validate(listContactsSchema), listContacts);
router.get("/:id", validate(idParamSchema), getContact);
router.post("/", validate(contactSchema), createContact);
router.put("/:id", validate(updateContactSchema), updateContact);
router.delete("/:id", requireRole("ADMIN"), validate(idParamSchema), deleteContact);

export default router;
