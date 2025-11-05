import { prisma } from "@/database/prisma";
import { AppError } from "@/utils/AppError";
import { CreateParecerSchema } from "@/schemas/parecer-schema";

export class ParecerService {
    async getByAluno(alunoId: string) {
        const aluno = await prisma.aluno.findUnique({
            where: { id: alunoId }
        });

        if (!aluno) {
            throw new AppError("Aluno não encontrado!", 404);
        }

        const parecer = await prisma.parecer.findFirst({
            where: { aluno_id: alunoId },
            orderBy: { data_atualizacao: 'desc' }
        });

        return parecer;
    }

    async upsert(alunoId: string, data: CreateParecerSchema) {
        const aluno = await prisma.aluno.findUnique({
            where: { id: alunoId }
        });

        if (!aluno) {
            throw new AppError("Aluno não encontrado!", 404);
        }

        const parecerExistente = await prisma.parecer.findFirst({
            where: {
                aluno_id: alunoId,
                ano: data.ano
            }
        });

        if (parecerExistente) {
            return await prisma.parecer.update({
                where: { id: parecerExistente.id },
                data: {
                    texto_parecer: data.texto_parecer,
                    data_atualizacao: new Date()
                }
            });
        }

        return await prisma.parecer.create({
            data: {
                aluno_id: alunoId,
                texto_parecer: data.texto_parecer,
                ano: data.ano
            }
        });
    }
}