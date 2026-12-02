import { describe, expect, it } from 'vitest';

import { parseNoInput } from '../src/main/ipc/validation';

describe('IPC validation', () => {
  it('accepts an omitted request body for read-only queries', () => {
    expect(() => parseNoInput(undefined)).not.toThrow();
  });

  it('rejects unexpected IPC input', () => {
    expect(() => parseNoInput({ unexpected: true })).toThrow();
  });
});
