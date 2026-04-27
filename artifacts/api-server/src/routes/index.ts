import { Router, type IRouter } from "express";
import healthRouter from "./health";
import inventoryRouter from "./inventory";
import notifyRouter from "./notify";

const router: IRouter = Router();

router.use(healthRouter);
router.use(inventoryRouter);
router.use(notifyRouter);

export default router;
