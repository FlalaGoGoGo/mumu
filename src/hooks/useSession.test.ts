import { describe, expect, it } from 'vitest';
import { generateSessionId } from './useSession';

describe('visitor identifiers', () => {
  it('uses cryptographically random identifiers rather than time-based tokens', () => {
    const first = generateSessionId();
    const second = generateSessionId();
    expect(first).toMatch(/^session_[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    expect(second).not.toBe(first);
  });
});