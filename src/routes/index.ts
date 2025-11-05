import { Router } from "express";
import { alunosRoutes } from "./alunos-routes";
import { professorRoutes } from "./professores-routes";
import { oficinaRoutes } from "./oficina-routes";
import { aulasRoutes } from "./aulas-routes";
import { presencasRoutes } from "./presencas-routes";
import { parecerRoutes } from "./parecer-routes";
import { dashboardRoutes } from "./dashboard-routes";
import { ensureAuthenticated } from "@/middleware/ensureAuthenticated";
import { verifyUserAuthorization } from "@/middleware/verifyUserAuthorization";

const routes = Router();

//rotas protegidas
routes.use(ensureAuthenticated);
routes.use("/dashboard", dashboardRoutes);
routes.use("/professores", verifyUserAuthorization(["admin"]),professorRoutes);
routes.use("/alunos", alunosRoutes);
routes.use("/oficinas", verifyUserAuthorization(["admin"]), oficinaRoutes);
routes.use("/aulas", aulasRoutes);
routes.use("/presencas", presencasRoutes);
routes.use("/parecer", parecerRoutes);

export { routes };