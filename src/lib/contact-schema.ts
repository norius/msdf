import { z } from "zod";

const privacyAcknowledgement = z.boolean().refine((value) => value === true, {
  message: "È necessario confermare di aver letto l'informativa sulla privacy",
});

export const contactFormSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(1, "Il nome è obbligatorio")
    .max(100, "Nome troppo lungo (max 100 caratteri)"),
  email: z
    .string()
    .trim()
    .email("Inserisci un indirizzo email valido")
    .max(150, "Email troppo lunga"),
  telefono: z.string().trim().max(30, "Numero troppo lungo").optional(),
  corso: z.string().trim().max(100).optional(),
  messaggio: z
    .string()
    .trim()
    .min(1, "Il messaggio è obbligatorio")
    .max(3000, "Messaggio troppo lungo (max 3000 caratteri)"),
  bot_field: z.string().optional(),
  privacy: privacyAcknowledgement,
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export const auditionFormSchema = z
  .object({
    nome: z
      .string()
      .trim()
      .min(1, "Il nome è obbligatorio")
      .max(100, "Nome troppo lungo (max 100 caratteri)"),
    email: z
      .string()
      .trim()
      .email("Inserisci un indirizzo email valido")
      .max(150, "Email troppo lunga"),
    telefono: z
      .string()
      .trim()
      .min(1, "Il numero di telefono è obbligatorio")
      .max(30, "Numero troppo lungo"),
    esperienze: z.string().trim().max(3000, "Testo troppo lungo (max 3000 caratteri)").optional(),
    isMinor: z.boolean().optional(),
    genitoreContatto: z.string().trim().max(150, "Testo troppo lungo").optional(),
    bot_field: z.string().optional(),
    privacy: privacyAcknowledgement,
  })
  .refine((data) => !data.isMinor || Boolean(data.genitoreContatto), {
    message: "Il contatto di un genitore o tutore è obbligatorio per i minorenni",
    path: ["genitoreContatto"],
  });

export type AuditionFormData = z.infer<typeof auditionFormSchema>;
