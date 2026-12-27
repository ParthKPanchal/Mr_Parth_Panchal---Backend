import { Router } from "express";
import { getAllUsersController } from "../controllers/user.controller.js";
import { validate } from "../middleware/validate.middleware.js";
import { getUsersSchema } from "../validators/user.validator.js";

const router = Router();

router.get("/", validate(getUsersSchema, "query"), getAllUsersController);

export default router;
