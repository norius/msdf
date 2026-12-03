import { describe, expect, expectTypeOf, it } from "vitest";
import type { z } from "zod";
import {
  auditionFormSchema,
  contactFormSchema,
  type AuditionFormData,
  type ContactFormData,
} from "./contact-schema";
import { ADMISSIONS_OPEN, getAdmissionsClosedResponse } from "./admissions";

const contact: ContactFormData = {
  nome: "Mario Rossi",
  email: "mario@example.com",
  messaggio: "Informazioni sui corsi",
  privacy: true,
};

const audition: AuditionFormData = {
  nome: "Mario Rossi",
  email: "mario@example.com",
  telefono: "+39 380 1234567",
  privacy: true,
};

describe("privacy acknowledgement", () => {
  it("keeps boolean input and inferred client types", () => {
    expectTypeOf<z.input<typeof contactFormSchema>["privacy"]>().toEqualTypeOf<boolean>();
    expectTypeOf<z.input<typeof auditionFormSchema>["privacy"]>().toEqualTypeOf<boolean>();
    expectTypeOf<ContactFormData["privacy"]>().toEqualTypeOf<boolean>();
    expectTypeOf<AuditionFormData["privacy"]>().toEqualTypeOf<boolean>();
  });

  for (const [name, schema, data] of [
    ["contact", contactFormSchema, contact],
    ["audition", auditionFormSchema, audition],
  ] as const) {
    it(`${name} accepts true`, () => {
      expect(schema.safeParse(data).success).toBe(true);
    });

    it.each([false, undefined, null, "true", "on", 1])(`${name} rejects privacy %s`, (privacy) => {
      const result = schema.safeParse({ ...data, privacy });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((issue) => issue.path[0] === "privacy")).toBe(true);
      }
    });

    it(`${name} rejects an omitted acknowledgement`, () => {
      const { privacy: _privacy, ...withoutPrivacy } = data;
      expect(schema.safeParse(withoutPrivacy).success).toBe(false);
    });

    it(`${name} rejects an invalid email`, () => {
      expect(schema.safeParse({ ...data, email: "not-an-email" }).success).toBe(false);
    });
  }
});

describe("contact validation", () => {
  it("trims fields and preserves the honeypot for the handler", () => {
    expect(
      contactFormSchema.parse({
        nome: "  Mario Rossi  ",
        email: "  mario@example.com  ",
        telefono: "  +39 380 1234567  ",
        messaggio: "  Informazioni sui corsi  ",
        bot_field: "bot",
        privacy: true,
      }),
    ).toEqual({ ...contact, telefono: "+39 380 1234567", bot_field: "bot" });
  });

  it("discards the removed course field from legacy submissions", () => {
    expect(contactFormSchema.parse({ ...contact, corso: "Hip Hop" })).toEqual(contact);
  });

  it.each(["nome", "messaggio"])("rejects whitespace-only %s", (field) => {
    expect(contactFormSchema.safeParse({ ...contact, [field]: " \t\n " }).success).toBe(false);
  });

  it.each([
    ["nome", 100],
    ["telefono", 30],
    ["messaggio", 3000],
  ] as const)("enforces the %s limit of %i after trimming", (field, limit) => {
    expect(
      contactFormSchema.safeParse({ ...contact, [field]: ` ${"a".repeat(limit)} ` }).success,
    ).toBe(true);
    expect(
      contactFormSchema.safeParse({ ...contact, [field]: "a".repeat(limit + 1) }).success,
    ).toBe(false);
  });
});

describe("audition validation", () => {
  it.each(["nome", "telefono"])("rejects whitespace-only %s", (field) => {
    expect(auditionFormSchema.safeParse({ ...audition, [field]: " \t\n " }).success).toBe(false);
  });

  it.each([
    ["nome", 100],
    ["telefono", 30],
    ["esperienze", 3000],
    ["genitoreContatto", 150],
  ] as const)("enforces the %s limit of %i after trimming", (field, limit) => {
    expect(
      auditionFormSchema.safeParse({ ...audition, [field]: ` ${"a".repeat(limit)} ` }).success,
    ).toBe(true);
    expect(
      auditionFormSchema.safeParse({ ...audition, [field]: "a".repeat(limit + 1) }).success,
    ).toBe(false);
  });

  it.each([undefined, "", " \t\n "])(
    "requires a nonempty guardian contact for minors (%s)",
    (genitoreContatto) => {
      const result = auditionFormSchema.safeParse({ ...audition, isMinor: true, genitoreContatto });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues.some((issue) => issue.path[0] === "genitoreContatto")).toBe(
          true,
        );
      }
    },
  );

  it("accepts and trims guardian contact and experience for minors", () => {
    expect(
      auditionFormSchema.parse({
        ...audition,
        isMinor: true,
        genitoreContatto: "  Tutore +39 380 1234567  ",
        esperienze: "  Hip Hop  ",
      }),
    ).toEqual({
      ...audition,
      isMinor: true,
      genitoreContatto: "Tutore +39 380 1234567",
      esperienze: "Hip Hop",
    });
  });

  it.each([false, undefined])("does not require guardian contact when isMinor is %s", (isMinor) => {
    expect(auditionFormSchema.safeParse({ ...audition, isMinor }).success).toBe(true);
  });
});

describe("shared email limit", () => {
  it("accepts 150 characters and rejects 151 in both schemas", () => {
    const email = `${"a".repeat(60)}@${"b".repeat(63)}.${"c".repeat(25)}`;
    expect(email).toHaveLength(150);
    for (const [schema, data] of [
      [contactFormSchema, contact],
      [auditionFormSchema, audition],
    ] as const) {
      expect(schema.safeParse({ ...data, email: ` ${email} ` }).success).toBe(true);
      expect(schema.safeParse({ ...data, email: `${email}c` }).success).toBe(false);
    }
  });
});

describe("admissions", () => {
  it("keeps admissions closed and returns a failure without server or email dependencies", () => {
    expect(ADMISSIONS_OPEN).toBe(false);
    expect(getAdmissionsClosedResponse()).toEqual({
      success: false,
      error: "Le candidature sono attualmente chiuse.",
    });
  });
});
