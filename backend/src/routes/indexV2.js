import { Router } from "express";
import routerV1 from "./index.js";
import { getAllUsersV2 } from "../controllers/user.js";
import { checkJWT } from "../middlewares/authentication/checkJWT.js";
import { checkRole } from "../middlewares/authorization/checkRole.js";
import { ROLES } from "../constants/roles.js";

const router = Router();

router.get("/user", checkJWT, checkRole(ROLES.ADMIN), getAllUsersV2);

router.use(routerV1);

export default router;
