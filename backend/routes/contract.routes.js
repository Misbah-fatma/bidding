import express from "express";
import * as controller from "../controllers/contract.controller.js";
import upload from "../middlewares/upload.js";

const router = express.Router();

router.post(
  "/",
  upload.array("documents"),
  controller.createContract
);
router.get("/", controller.getContracts);
router.get("/:id", controller.getContract);
router.put("/:id", controller.updateContract);
router.delete("/:id", controller.deleteContract);


export default router;
