import { afterEach, describe, expect, it, vi } from "vitest";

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

import { submitAuditionForm, submitContactForm } from "./actions";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

describe("contact email handler", () => {
  it("sends name, email, optional phone and escaped message without a course field", async () => {
    vi.stubEnv("RESEND_API_KEY", "test-only-key");
    vi.stubEnv("CONTACT_EMAIL_FROM", "verified-sender@example.com");
    vi.stubEnv("CONTACT_EMAIL_TO", "school@example.com");
    send.mockResolvedValueOnce({ error: null });
    const response = await submitContactForm({
      data: {
        nome: "Mario Rossi",
        email: "mario@example.com",
        messaggio: "<script>alert('test')</script>",
        privacy: true,
      },
    });
    expect(response).toEqual({ success: true });
    expect(send).toHaveBeenCalledOnce();
    const email = send.mock.calls[0]![0];
    expect(email.subject).toBe("[Nuovo Contatto MSDF] Mario Rossi");
    expect(email.replyTo).toBe("mario@example.com");
    expect(email.to).toBe("school@example.com");
    expect(email.text).not.toContain("Corso di interesse");
    expect(email.html).not.toContain("Corso di interesse");
    expect(email.html).not.toContain("<script>");
    expect(email.html).toContain("&lt;script&gt;");
  });
});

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
