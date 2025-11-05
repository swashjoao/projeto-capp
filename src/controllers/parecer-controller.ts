import { Request, Response } from "express";
import { ParecerService } from "@/services/parecer-service";
import { CreateParecerSchema } from "@/schemas/parecer-schema";

export class ParecerController {
    private parecerService = new ParecerService();

    async getByAluno(req: Request, res: Response) {
        const { aluno_id } = req.params;

        const parecer = await this.parecerService.getByAluno(aluno_id);

        return res.json(parecer);
    }

    async upsert(req: Request, res: Response) {
        const { aluno_id } = req.params;
        const data = req.body as CreateParecerSchema;

        const parecer = await this.parecerService.upsert(aluno_id, data);

        return res.json({
            message: "Parecer salvo com sucesso!",
            parecer
        });
    }
}