// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { CookieConsent } from "./CookieConsent";
import { GoogleMap } from "./dance/GoogleMap";
import { YouTubeSection } from "./dance/YouTubeSection";
import { FALLBACK_YOUTUBE_VIDEOS } from "@/lib/youtube";
import {
  CONSENT_STORAGE_KEY,
  createConsentRecord,
  getConsentSnapshot,
  openConsentSettings,
  saveConsent,
} from "@/lib/cookie-consent";

function Harness() {
  return (
    <>
      <GoogleMap />
      <YouTubeSection videos={FALLBACK_YOUTUBE_VIDEOS} />
      <button id="cookie-preferences" onClick={openConsentSettings}>
        Preferenze cookie
      </button>
      <CookieConsent />
    </>
  );
}

function storeChoice(maps: boolean, youtube: boolean) {
  localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(createConsentRecord({ maps, youtube })));
}

beforeEach(() => {
  // Reset the in-memory fallback left by the blocked-storage test as well.
  saveConsent({ maps: false, youtube: false });
  localStorage.clear();
  window.dispatchEvent(new StorageEvent("storage", { key: CONSENT_STORAGE_KEY }));
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe("optional media consent", () => {
  it("never server-renders an iframe or thumbnail, even with remembered acceptance", () => {
    storeChoice(true, true);
    const html = renderToStaticMarkup(<Harness />);
    expect(html).not.toContain("<iframe");
    expect(html).not.toContain("<img");
  });

  it("defaults to no external resources and offers equally styled accept/reject actions", () => {
    const { container } = render(<Harness />);
    expect(container.querySelector("iframe, img")).toBeNull();
    const accept = screen.getByRole("button", { name: "Accetta tutti" });
    const reject = screen.getByRole("button", { name: "Rifiuta tutti" });
    expect(accept.className).toBe(reject.className);
    expect(localStorage.getItem(CONSENT_STORAGE_KEY)).toBeNull();
    fireEvent.scroll(window);
    expect(container.querySelector("iframe, img")).toBeNull();
  });

  it.each(["Rifiuta tutti", "Chiudi e rifiuta i servizi facoltativi"])(
    "remembers refusal via %s across remounts",
    (name) => {
      const view = render(<Harness />);
      fireEvent.click(screen.getByRole("button", { name }));
      expect(getConsentSnapshot()).toMatchObject({ maps: false, youtube: false });
      expect(screen.queryByText("Cookie e contenuti esterni")).toBeNull();
      view.unmount();
      const { container } = render(<Harness />);
      expect(screen.queryByText("Cookie e contenuti esterni")).toBeNull();
      expect(container.querySelector("iframe, img")).toBeNull();
    },
  );

  it("accepts both services and removes them immediately on withdrawal", () => {
    const { container } = render(<Harness />);
    fireEvent.click(screen.getByRole("button", { name: "Accetta tutti" }));
    expect(container.querySelector("iframe")?.src).toContain("maps.google.com");
    expect(container.querySelectorAll("img")).toHaveLength(6);
    expect(screen.queryByRole("button", { name: /Gestisci consenso/ })).toBeNull();
    expect(screen.queryByRole("button", { name: "Preferenze per Google Maps" })).toBeNull();
    expect(
      screen.queryByRole("button", { name: "Preferenze per le anteprime YouTube" }),
    ).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Preferenze cookie" }));
    const dialog = screen.getByRole("dialog", { name: "Preferenze cookie" });
    fireEvent.click(within(dialog).getByRole("button", { name: "Rifiuta tutti" }));
    expect(container.querySelector("iframe, img")).toBeNull();
    expect(getConsentSnapshot()).toMatchObject({ maps: false, youtube: false });
    expect(screen.getByRole("button", { name: "Preferenze per Google Maps" })).not.toBeNull();
    expect(
      screen.getByRole("button", { name: "Preferenze per le anteprime YouTube" }),
    ).not.toBeNull();
  });

  it("requires saving granular choices and keeps Maps and YouTube independent", () => {
    const { container } = render(<Harness />);
    fireEvent.click(screen.getByRole("button", { name: "Personalizza" }));
    const dialog = screen.getByRole("dialog");
    const maps = within(dialog).getByRole("checkbox", {
      name: "Google Maps — mappa interattiva",
    }) as HTMLInputElement;
    const youtube = within(dialog).getByRole("checkbox", {
      name: "YouTube — anteprime video",
    }) as HTMLInputElement;
    expect(maps.checked).toBe(false);
    expect(youtube.checked).toBe(false);
    fireEvent.click(maps);
    expect(container.querySelector("iframe, img")).toBeNull();
    fireEvent.click(within(dialog).getByRole("button", { name: "Salva preferenze" }));
    expect(container.querySelector("iframe")).not.toBeNull();
    expect(container.querySelector("img")).toBeNull();
    act(() => saveConsent({ maps: false, youtube: true }));
    expect(container.querySelector("iframe")).toBeNull();
    expect(container.querySelectorAll("img")).toHaveLength(6);
  });

  it("discarding settings does not grant consent", () => {
    const { container } = render(<Harness />);
    fireEvent.click(screen.getByRole("button", { name: "Personalizza" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "Google Maps — mappa interattiva" }));
    fireEvent.click(screen.getByRole("button", { name: "Chiudi senza salvare" }));
    expect(container.querySelector("iframe, img")).toBeNull();
    expect(getConsentSnapshot()).toBeNull();
    expect(screen.getByText("Cookie e contenuti esterni")).not.toBeNull();
  });

  it("hydrates remembered preferences without prompting again", () => {
    storeChoice(false, true);
    const { container } = render(<Harness />);
    expect(container.querySelector("iframe")).toBeNull();
    expect(container.querySelectorAll("img")).toHaveLength(6);
    expect(screen.queryByText("Cookie e contenuti esterni")).toBeNull();
  });

  it("observes withdrawal and storage clearing in other tabs", () => {
    storeChoice(true, true);
    const { container } = render(<Harness />);
    act(() => {
      storeChoice(false, false);
      window.dispatchEvent(new StorageEvent("storage", { key: CONSENT_STORAGE_KEY }));
    });
    expect(container.querySelector("iframe, img")).toBeNull();
    expect(screen.queryByText("Cookie e contenuti esterni")).toBeNull();
    act(() => {
      localStorage.clear();
      window.dispatchEvent(new StorageEvent("storage", { key: null }));
    });
    expect(screen.getByText("Cookie e contenuti esterni")).not.toBeNull();
  });

  it("fails closed for corrupt storage and expired choices", () => {
    localStorage.setItem(CONSENT_STORAGE_KEY, '{"maps":true,"youtube":true}');
    const { container } = render(<Harness />);
    expect(container.querySelector("iframe, img")).toBeNull();
    expect(screen.getByText("Cookie e contenuti esterni")).not.toBeNull();
  });

  it("unloads resources when consent expires while the page is open", () => {
    vi.useFakeTimers();
    const now = Date.UTC(2026, 11, 3, 10);
    vi.setSystemTime(now);
    const record = createConsentRecord(
      { maps: true, youtube: true },
      Date.UTC(2026, 5, 3, 10, 0, 1),
    );
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
    const { container } = render(<Harness />);
    expect(container.querySelector("iframe")).not.toBeNull();
    act(() => {
      vi.advanceTimersByTime(1001);
    });
    expect(container.querySelector("iframe, img")).toBeNull();
    expect(screen.getByText("Cookie e contenuti esterni")).not.toBeNull();
  });

  it("honors withdrawal even when storage writes and removal are blocked", () => {
    storeChoice(true, true);
    const { container } = render(<Harness />);
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Unavailable");
    });
    vi.spyOn(Storage.prototype, "removeItem").mockImplementation(() => {
      throw new Error("Unavailable");
    });
    act(() => saveConsent({ maps: false, youtube: false }));
    expect(container.querySelector("iframe, img")).toBeNull();
    expect(getConsentSnapshot()).toMatchObject({ maps: false, youtube: false });
  });

  it("ignores arbitrary thumbnail URLs and handles blocked thumbnails locally", () => {
    storeChoice(false, true);
    const { container } = render(
      <>
        <YouTubeSection
          videos={[{ ...FALLBACK_YOUTUBE_VIDEOS[0]!, thumbnail: "https://tracker.example/image" }]}
        />
      </>,
    );
    const image = container.querySelector("img")!;
    expect(image.src).toBe("https://i.ytimg.com/vi/zVHjE1y5ekY/hqdefault.jpg");
    fireEvent.error(image);
    expect(container.querySelector("img")).toBeNull();
    expect(screen.getByText("Anteprima non disponibile")).not.toBeNull();
    expect(screen.getByRole("link", { name: /Guarda su YouTube:/ })).not.toBeNull();
  });
});
