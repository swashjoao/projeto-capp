import { z } from "zod";

export const createParecerSchema = z.object({
    texto_parecer: z.string().min(10, { message: "Parecer deve ter no mínimo 10 caracteres" }),
    ano: z.number().int().min(2000).max(new Date().getFullYear() + 1)
});

export const updateParecerSchema = z.object({
    texto_parecer: z.string().min(10, { message: "Parecer deve ter no mínimo 10 caracteres" }).optional(),
    ano: z.number().int().min(2000).max(new Date().getFullYear() + 1).optional()
});

export const parecerParamsSchema = z.object({
    aluno_id: z.string().uuid("ID do aluno deve ser um UUID válido")
});

export type CreateParecerSchema = z.infer<typeof createParecerSchema>;
export type UpdateParecerSchema = z.infer<typeof updateParecerSchema>;
export type ParecerParamsSchema = z.infer<typeof parecerParamsSchema>;