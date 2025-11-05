import { Request, Response } from "express";
import { DashboardService } from "@/services/dashboard-service";

export class DashboardController {
    private dashboardService = new DashboardService();

    async getProfessorDashboard(req: Request, res: Response) {
        const professorUid = req.user?.uid!;

        const dashboard = await this.dashboardService.getProfessorDashboard(professorUid);

        return res.json(dashboard);
    }
}