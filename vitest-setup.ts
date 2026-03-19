import { installGlobals } from "@remix-run/node";
import "@testing-library/jest-dom/vitest";
import { vi, expect } from 'vitest';
import * as matchers from '@testing-library/jest-dom/matchers';

// Remix v3 でも Web 標準 API (Fetch, Request, Response 等) の初期化が必要な場合があります
installGlobals();

// Add custom jest matchers for asserting on DOM nodes.
expect.extend(matchers);

// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
  })),
});

// Mock scrollIntoView
window.HTMLElement.prototype.scrollIntoView = vi.fn();
