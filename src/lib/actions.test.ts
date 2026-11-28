import { describe, expect, it, vi } from "vitest";

const { send } = vi.hoisted(() => ({ send: vi.fn() }));

vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => ({
    validator: () => ({ handler: (handler: unknown) => handler }),
  }),
}));

vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));

import { submitAuditionForm } from "./actions";

describe("closed audition handler", () => {
  it("rejects a direct valid submission without invoking the email provider", async () => {
    const response = await submitAuditionForm({
      data: {
        nome: "Mario Rossi",
        email: "mario@example.com",
        telefono: "+39 380 1234567",
        privacy: true,
      },
    });

    expect(response).toEqual({
      success: false,
      error: "Le candidature sono attualmente chiuse.",
    });
    expect(send).not.toHaveBeenCalled();
  });
});
