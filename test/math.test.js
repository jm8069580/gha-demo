import { describe, it, expect } from 'vitest';
import { sum, multiply } from '../src/math.js';

describe('math', () => {
  it('suma dos números', () => {
    expect(sum(2, 3)).toBe(5);
  });

  it('multiplica dos números', () => {
    expect(multiply(3, 4)).toBe(12);
  });
});
