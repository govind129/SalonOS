import { Router, type IRouter } from "express";
import healthRouter from "./health";
import settingsRouter from "./settings";
import whatsappRouter from "./whatsapp";
import { adminAuth } from "../middleware/adminAuth";

const router: IRouter = Router();

router.use(healthRouter);
// Settings and WhatsApp routes require admin auth
router.use("/settings", adminAuth);
router.use("/whatsapp", adminAuth);
router.use(settingsRouter);
router.use(whatsappRouter);

export default router;
