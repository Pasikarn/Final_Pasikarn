import { Router } from "express";
import { expenseController } from "../controllers/expense.controller.js";
import { authenticate } from "../middleware/authenticate.middleware.js";
import { checkUser } from "../middleware/check-user.middleware.js";

export const expenseRouter = Router();

expenseRouter.use(authenticate);
expenseRouter.use(checkUser);

expenseRouter.post("/", expenseController.create);
