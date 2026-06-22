import express from "express";
import { notFoundMiddleware } from "./middleware/not-found.middleware.js";
import { env } from "./config/env.js";
import { errorMiddleware } from "./middleware/error.middleware.js";
import morgan from "morgan";
import { authRouter } from "./routes/auth.route.js";
import { expenseRouter } from "./routes/expense.route.js";

const app = express();

app.use(express.json());
app.use(morgan("dev"));

app.use("/auth", authRouter);
app.use("/expense", expenseRouter);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

app.listen(env.PORT, (err) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`serving running on port: ${env.PORT}`);
});
