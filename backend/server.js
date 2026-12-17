import express from "express";
import { default as Router } from "./src/routes/index.js";
import { UPLOAD_DIR } from "./src/middlewares/upload.js";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { readFileSync } from "node:fs";
import RouterV2 from "./src/routes/indexV2.js";

const swaggerSpec = JSON.parse(
  readFileSync(new URL("./swagger/spec.json", import.meta.url), "utf8"),
);

const app = express();
const port = 3001;

app.use(
  cors({
    origin: ["http://localhost:5173", "https://editor.swagger.io"],
  }),
);

app.use(express.json());
app.use("/uploads", express.static(UPLOAD_DIR));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/v1", Router);
app.use("/api/v2", RouterV2);

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
