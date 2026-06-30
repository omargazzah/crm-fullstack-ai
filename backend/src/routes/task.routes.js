import { Router } from "express";

import { createTask, deleteTask, getTask, listTasks, updateTask } from "../controllers/task.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { idParamSchema } from "../validators/shared.validator.js";
import { listTasksSchema, taskSchema, updateTaskSchema } from "../validators/task.validator.js";

const router = Router();

router.use(requireAuth);
router.get("/", validate(listTasksSchema), listTasks);
router.get("/:id", validate(idParamSchema), getTask);
router.post("/", validate(taskSchema), createTask);
router.put("/:id", validate(updateTaskSchema), updateTask);
router.delete("/:id", requireRole("ADMIN"), validate(idParamSchema), deleteTask);

export default router;
