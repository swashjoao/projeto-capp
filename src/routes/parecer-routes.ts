import { Router } from "express";
import { ParecerController } from "@/controllers/parecer-controller";
import { ensureAuthenticated } from "@/middleware/ensureAuthenticated";
import { verifyUserAuthorization } from "@/middleware/verifyUserAuthorization";
import { validateBody, validateParams } from "@/middleware/ValidateSchema";
import { createParecerSchema, parecerParamsSchema } from "@/schemas/parecer-schema";

const parecerRoutes = Router();
const parecerController = new ParecerController();

parecerRoutes.use(ensureAuthenticated);
parecerRoutes.use(verifyUserAuthorization(["professor", "admin"]));

parecerRoutes.get(
    "/:aluno_id",
    validateParams(parecerParamsSchema),
    parecerController.getByAluno.bind(parecerController)
);

parecerRoutes.post(
    "/:aluno_id",
    validateParams(parecerParamsSchema),
    validateBody(createParecerSchema),
    parecerController.upsert.bind(parecerController)
);

export { parecerRoutes };