import { Router } from "express";
import { checkJWT } from "../middlewares/authentication/checkJWT.js";
import { uploadImage } from "../middlewares/upload.js";

const router = Router();

router.post("/", checkJWT, (req, res) => {
  uploadImage(req, res, (err) => {
    if (err) {
      return res.status(400).json({ message: err.message });
    }
    if (!req.file) {
      return res.status(400).json({ message: "Aucune image reçue" });
    }
    return res.status(201).json({ path: `/uploads/${req.file.filename}` });
  });
});

export default router;
