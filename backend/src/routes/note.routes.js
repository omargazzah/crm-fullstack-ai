import { Router } from "express";

import { createNote, deleteNote, getNote, listNotes, updateNote } from "../controllers/note.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { listNotesSchema, noteSchema, updateNoteSchema } from "../validators/note.validator.js";
import { idParamSchema } from "../validators/shared.validator.js";

const router = Router();

router.use(requireAuth);
router.get("/", validate(listNotesSchema), listNotes);
router.get("/:id", validate(idParamSchema), getNote);
router.post("/", validate(noteSchema), createNote);
router.put("/:id", validate(updateNoteSchema), updateNote);
router.delete("/:id", requireRole("ADMIN"), validate(idParamSchema), deleteNote);

export default router;
