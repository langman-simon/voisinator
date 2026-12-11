import express from "express";
import { default as Router } from "./src/routes/index.js";
import { UPLOAD_DIR } from "./src/middlewares/upload.js";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./src/docs/swagger.js";

const app = express();
const port = 3001;

app.use(express.json());
app.use("/uploads", express.static(UPLOAD_DIR));
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec),
);
app.use(Router);

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
