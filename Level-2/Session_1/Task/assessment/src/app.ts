import express, { Application, Request, Response } from "express";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./docs/swagger";
import { logger } from "./middleware/logger";
import authRouter from "./routes/auth.routes";
import treasureRouter from "./routes/treasure.routes";
// Done
const app: Application = express();

app.use(express.json());


app.use(logger);


app.get("/health", (_req: Request, res: Response) => { // Ai
  res.status(200).json({ status: "ok" });
});


app.use("/auth", authRouter);
app.use("/treasures", treasureRouter);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

export default app;