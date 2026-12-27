import { Router } from "express";
import {
  getAllUsersController,
  getUserByIdController,
} from "../controllers/user.controller.js";
import { validate } from "../middleware/validate.middleware.js";
import {
  getUserByIdSchema,
  getUsersSchema,
} from "../validators/user.validator.js";

const router = Router();

router.get("/", validate(getUsersSchema, "query"), getAllUsersController);
router.get(
  "/:id",
  validate(getUserByIdSchema, "params"),
  getUserByIdController,
);
export default router;
