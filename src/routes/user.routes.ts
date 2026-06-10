import { Router } from "express";
import { searchUserController, /*getUserByIdController*/ } from "../controllers/user.controller";
import { getActivitiesController } from "../controllers/activities.controller";
import { getLevelController } from "../controllers/level.controller";
import { getAttendanceController } from "../controllers/attendance.controller";
import { getPositionController } from "../controllers/position.controller";

const router = Router();

router.get("/search/:id", searchUserController);
router.get("/activities/:id", getActivitiesController);
router.use("/level/:id", getLevelController);
router.use("/attendance/:id", getAttendanceController);
router.use("/position/:id", getPositionController);
//router.get("/:id", getUserByIdController);

export default router;