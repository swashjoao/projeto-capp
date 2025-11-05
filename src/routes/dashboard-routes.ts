import { Router } from "express";
import { DashboardController } from "@/controllers/dashboard-controller";
import { ensureAuthenticated } from "@/middleware/ensureAuthenticated";
import { verifyUserAuthorization } from "@/middleware/verifyUserAuthorization";

const dashboardRoutes = Router();
const dashboardController = new DashboardController();

dashboardRoutes.use(ensureAuthenticated);
dashboardRoutes.use(verifyUserAuthorization(["professor"]));

dashboardRoutes.get(
    "/professor",
    dashboardController.getProfessorDashboard.bind(dashboardController)
);

export { dashboardRoutes };