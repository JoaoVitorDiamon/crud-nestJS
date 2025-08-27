import z from "zod";

export const farmerSchema = z.object({
  fullName: z.string()
    .min(3, "O nome precisa ter pelo menos 3 caracteres")
    .max(100, "O nome não pode ter mais de 100 caracteres")
    .regex(/^[A-Za-zÀ-ÿ\s]+$/, "O nome só pode conter letras e espaços"),
  phone: z
    .string()
    .regex(/^\d{10,11}$/, "Telefone inválido")
    .optional(),
  active: z.boolean().optional(),
  birthDate: z.string().optional(),
  cpf: z.string().regex(/^\d{11}$/, "CPF inválido. Deve conter apenas 11 números, sem pontos ou traços"),
});