import { Router } from "express";
import { default as userRouter } from "./user.js";
import { default as publicationRouter } from "./publication.js";
import { default as categoryRouter } from "./category.js";
import { default as participationRouter } from "./participation.js";

const router = Router();

router.use("/user", userRouter);
router.use("/publication", publicationRouter);
router.use("/category", categoryRouter);
router.use("/participation", participationRouter);

export default router;
