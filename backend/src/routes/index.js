import { Router } from "express";
import { default as userRouter } from "./user.js";
import { default as publicationRouter } from "./publication.js";
import { default as categoryRouter } from "./category.js";
import { default as participationRouter } from "./participation.js";
import { default as roleRouter } from "./role.js";
import { default as uploadRouter } from "./upload.js";
import { default as roleRouter } from "./role.js";

const router = Router();

router.use("/user", userRouter);
router.use("/publication", publicationRouter);
router.use("/category", categoryRouter);
router.use("/participation", participationRouter);
router.use("/role", roleRouter);
router.use("/upload", uploadRouter);
router.use("/role", roleRouter);

export default router;
