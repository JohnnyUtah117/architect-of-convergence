import "@testing-library/jest-dom/vitest";

// jsdom has no IntersectionObserver; the Header observes sections to highlight
// the active one. Provide a no-op so the effect mounts cleanly in any test that
// renders the header (directly or via App).
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

if (typeof globalThis.IntersectionObserver === "undefined") {
  globalThis.IntersectionObserver =
    IntersectionObserverStub as unknown as typeof IntersectionObserver;
}
