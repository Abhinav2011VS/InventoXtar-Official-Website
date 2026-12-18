import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

afterEach(() => {
  cleanup();
  window.history.replaceState({}, "", "/");
  vi.restoreAllMocks();
});

class MockIntersectionObserver {
  observe(element) {
    element.classList.add("is-visible");
  }

  unobserve() {}
  disconnect() {}
}

vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
Object.defineProperty(window, "scrollTo", {
  configurable: true,
  value: vi.fn(),
});
