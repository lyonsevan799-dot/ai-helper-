import { describe, expect, it } from 'vitest';

import { ToolRegistry } from '../src/main/tools/toolRegistry';
import type { RelayTool } from '../src/shared/tools';

const tool: RelayTool<{ value: string }, string> = {
  descriptor: {
    id: 'test.tool',
    name: 'Test Tool',
    description: 'A tool used by registry tests.',
    inputSchema: { type: 'object' },
    outputSchema: { type: 'string' },
    riskLevel: 'read',
    requiredPermissions: ['read'],
  },
  validateInput: (input): input is { value: string } => {
    if (typeof input !== 'object' || input === null) {
      return false;
    }

    return 'value' in input && typeof input.value === 'string';
  },
  validateOutput: (output): output is string => typeof output === 'string',
  execute: async (input) => input.value,
};

describe('ToolRegistry', () => {
  it('registers and retrieves tools', () => {
    const registry = new ToolRegistry();

    registry.register(tool);

    expect(registry.get('test.tool')).toBe(tool);
    expect(registry.list()).toEqual([tool.descriptor]);
  });

  it('rejects duplicate tool IDs', () => {
    const registry = new ToolRegistry();
    registry.register(tool);

    expect(() => registry.register(tool)).toThrow(
      'Tool is already registered: test.tool',
    );
  });
});
