import { Router } from "express";
import { default as userRouter } from "./user.js";
import { default as publicationRouter } from "./publication.js";
import { default as categoryRouter } from "./category.js";

const router = Router();

router.use("/user", userRouter);
router.use("/publication", publicationRouter);
router.use("/category", categoryRouter);

export default router;
