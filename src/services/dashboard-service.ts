import { prisma } from "@/database/prisma";
import { AppError } from "@/utils/AppError";
import { Prisma } from "@prisma/client";

interface AlunoComPareceres {
    id: string;
    pareceres: { ano: number }[];
}

type OficinaComAlunos = Prisma.OficinaGetPayload<{
    include: {
        alunos: {
            where: { ativo: true };
            select: { id: true; pareceres: { select: { ano: true } } };
        };
    };
}> & { alunos: AlunoComPareceres[] };

export class DashboardService {
    async getProfessorDashboard(professorUid: string) {
        const usuario = await prisma.usuario.findUnique({
            where: { firebase_uid: professorUid },
            include: { professor: true },
        });

        if (!usuario || !usuario.professor) {
            throw new AppError("Professor não encontrado!", 404);
        }

        const professorId = usuario.professor.id;

        const oficinas = (await prisma.oficina.findMany({
            where: { instrutorId: professorId },
            include: {
                alunos: {
                    where: { ativo: true },
                    select: {
                        id: true,
                        pareceres: { select: { ano: true } },
                    },
                },
            },
        })) as OficinaComAlunos[];

        const oficinaIds = oficinas.map((o) => o.id);
        const alunos = oficinas.flatMap((o) => o.alunos);
        const alunoIds = alunos.map((a) => a.id);
        const totalAlunos = alunoIds.length;
        const anoAtual = new Date().getFullYear();

        if (alunoIds.length === 0 || oficinaIds.length === 0) {
            return { totalAlunos, frequenciaMedia: 0, pareceresPendentes: 0 };
        }

        const aulas = await prisma.aula.findMany({
            where: { oficina_id: { in: oficinaIds } },
            select: { id: true },
        });
        const aulaIds = aulas.map(({ id }) => id);

        if (aulaIds.length === 0) {
            return { totalAlunos, frequenciaMedia: 0, pareceresPendentes: 0 };
        }

        const presencasAgg = await prisma.presenca.groupBy({
            by: ["aluno_id", "status", "aula_id"],
            where: {
                aluno_id: { in: alunoIds },
                aula_id: { in: aulaIds },
            },
            _count: { _all: true },
        });

        let totalAulas = 0;
        let totalPresencas = 0;

        for (const row of presencasAgg) {
            totalAulas += row._count._all;
            if (row.status === "PRESENTE") totalPresencas += row._count._all;
        }

        let pareceresPendentes = 0;
        for (const a of alunos) {
            const temParecerAnoAtual = a.pareceres.some((p) => p.ano === anoAtual);
            if (!temParecerAnoAtual) {
                pareceresPendentes++;
            }
        }

        const frequenciaMedia = totalAulas > 0
            ? Math.round((totalPresencas / totalAulas) * 100)
            : 0;

        return {
            totalAlunos,
            frequenciaMedia,
            pareceresPendentes,
        };
    }
}
