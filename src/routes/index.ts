import { Router } from "express";
import userRoutes from "./user.routes";
import { getClustersController, getClusterController } from "../controllers/clusters.controller";
import { getModulesController, getModuleController, getModuleProjectsController, getModuleProjectController } from "../controllers/modules.controller";
import { getExamsController } from "../controllers/exams.controller";

const router = Router();

router.use("/user", userRoutes);
router.use("/clusters/:id", getClusterController);
router.use("/clusters/", getClustersController);

router.use("/modules/:moduleId/projects/:projectId", getModuleProjectController);
router.use("/modules/:moduleId/projects", getModuleProjectsController);
router.use("/modules/:moduleId", getModuleController);
router.use("/modules/", getModulesController);

router.use("/exams/", getExamsController);

export default router;