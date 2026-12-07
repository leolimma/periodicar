import { ChemicalElement } from '../types';

/**
 * Generates the canonical URL for an element page (opens directly on the Video tab).
 */
export function getElementQRUrl(elementNumber: number): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return `${window.location.origin}/?element=${elementNumber}`;
  }
  return `/?element=${elementNumber}`;
}

/**
 * Resolves a ChemicalElement from a scanned QR code string, URL, number, or symbol.
 * Supports:
 * - Full URLs with query param: "https://.../ ?element=6" or "?elemento=6"
 * - URLs with path: "https://.../element/6" or "/elemento/6" or "/element/C"
 * - Legacy format: "ELEMENT:6", "ELEMENT:C"
 * - Direct number or symbol: "6", "C"
 */
export function parseElementFromQR(
  rawText: string,
  allElements: ChemicalElement[]
): ChemicalElement | null {
  const trimmed = rawText.trim();
  if (!trimmed) return null;

  let candidate: string | null = null;

  // 1. Try URL parsing (full URL or relative path/query)
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('/') ||
    trimmed.includes('element=') ||
    trimmed.includes('elemento=')
  ) {
    try {
      const base = typeof window !== 'undefined' && window.location?.origin
        ? window.location.origin
        : 'https://elementalpro.local';
      const parsed = new URL(trimmed, base);

      const queryVal =
        parsed.searchParams.get('element') ||
        parsed.searchParams.get('elemento') ||
        parsed.searchParams.get('el');

      if (queryVal) {
        candidate = queryVal.trim();
      } else {
        const pathMatch = parsed.pathname.match(/\/(?:element|elemento)\/([^/?#]+)/i);
        if (pathMatch?.[1]) {
          candidate = decodeURIComponent(pathMatch[1]).trim();
        }
      }
    } catch {
      // Fallback below if URL constructor fails
    }
  }

  // 2. Legacy "ELEMENT:<num|symbol>" format
  if (!candidate && trimmed.toUpperCase().startsWith('ELEMENT:')) {
    candidate = trimmed.slice('ELEMENT:'.length).trim();
  }

  // 3. Direct number or symbol
  if (!candidate) {
    candidate = trimmed;
  }

  const num = parseInt(candidate, 10);
  if (!isNaN(num) && String(num) === candidate) {
    return allElements.find(e => e.number === num) || null;
  }

  const upper = candidate.toUpperCase();
  return allElements.find(e => e.symbol.toUpperCase() === upper) || null;
}

/**
 * Reads an element from the current browser URL (query params or pathname).
 */
export function getElementFromCurrentUrl(
  allElements: ChemicalElement[]
): ChemicalElement | null {
  if (typeof window === 'undefined') return null;

  const { search, pathname } = window.location;
  if (!search && !pathname) return null;

  const searchParams = new URLSearchParams(search);
  const queryVal =
    searchParams.get('element') ||
    searchParams.get('elemento') ||
    searchParams.get('el');

  if (queryVal) {
    return parseElementFromQR(queryVal, allElements);
  }

  const pathMatch = pathname.match(/\/(?:element|elemento)\/([^/?#]+)/i);
  if (pathMatch?.[1]) {
    return parseElementFromQR(decodeURIComponent(pathMatch[1]), allElements);
  }

  return null;
}
