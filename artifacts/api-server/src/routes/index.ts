import { Router, type IRouter } from "express";
import healthRouter from "./health";
import dashboardRouter from "./dashboard";
import deploymentsRouter from "./deployments";
import incidentsRouter from "./incidents";
import devicesRouter from "./devices";
import testersRouter from "./testers";
import sessionsRouter from "./sessions";
import environmentsRouter from "./environments";
import feedbackRouter from "./feedback";
import readinessRouter from "./readiness";
import diagnosticsRouter from "./diagnostics";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/dashboard", dashboardRouter);
router.use("/deployments", deploymentsRouter);
router.use("/incidents", incidentsRouter);
router.use("/devices", devicesRouter);
router.use("/testers", testersRouter);
router.use("/sessions", sessionsRouter);
router.use("/environments", environmentsRouter);
router.use("/feedback", feedbackRouter);
router.use("/readiness", readinessRouter);
router.use("/diagnostics", diagnosticsRouter);

export default router;
