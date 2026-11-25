import { describe, expect, it } from 'vitest';

const FORBIDDEN_PATTERNS: readonly { label: string; regex: RegExp }[] = [
  { label: 'type="file"', regex: /type\s*=\s*["']file["']/i },
  { label: 'FileReader', regex: /\bFileReader\b/ },
  { label: 'getUserMedia', regex: /\bgetUserMedia\b/ },
  { label: 'fetch(', regex: /\bfetch\s*\(/ },
  { label: 'localStorage', regex: /\blocalStorage\b/ },
  { label: 'sessionStorage', regex: /\bsessionStorage\b/ },
  { label: 'indexedDB', regex: /\bindexedDB\b/ },
];

const sourceModules = import.meta.glob<string>('/src/**/*.{ts,tsx,css}', {
  query: '?raw',
  import: 'default',
  eager: true,
});

describe('static privacy and security guardrails', () => {
  it('contains no file-upload, camera, network fetch, or storage APIs in src/', () => {
    const entries = Object.entries(sourceModules);
    expect(entries.length).toBeGreaterThan(0);

    const violations: string[] = [];
    for (const [filePath, content] of entries) {
      for (const pattern of FORBIDDEN_PATTERNS) {
        if (pattern.regex.test(content)) {
          violations.push(`${filePath}: matched forbidden pattern ${pattern.label}`);
        }
      }
    }

    expect(violations).toEqual([]);
  });
});
