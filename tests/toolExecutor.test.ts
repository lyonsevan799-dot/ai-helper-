import { describe, expect, it } from 'vitest';

import { PermissionService } from '../src/main/permissions/permissionService';
import { ToolExecutor } from '../src/main/tools/toolExecutor';
import { ToolRegistry } from '../src/main/tools/toolRegistry';
import type { RelayTool } from '../src/shared/tools';

const readTool: RelayTool<{ value: string }, string> = {
  descriptor: {
    id: 'test.read',
    name: 'Read Test Tool',
    description: 'Reads test data.',
    inputSchema: { type: 'object' },
    outputSchema: { type: 'string' },
    riskLevel: 'read',
    requiredPermissions: ['read'],
  },
  validateInput: (input): input is { value: string } => {
    return (
      typeof input === 'object' &&
      input !== null &&
      'value' in input &&
      typeof input.value === 'string'
    );
  },
  validateOutput: (output): output is string => typeof output === 'string',
  execute: async (input) => input.value,
};

const writeTool: RelayTool<Record<string, never>, string> = {
  descriptor: {
    id: 'test.write',
    name: 'Write Test Tool',
    description: 'Writes test data.',
    inputSchema: { type: 'object' },
    outputSchema: { type: 'string' },
    riskLevel: 'medium',
    requiredPermissions: ['write'],
  },
  validateInput: (input): input is Record<string, never> =>
    typeof input === 'object' && input !== null,
  validateOutput: (output): output is string => typeof output === 'string',
  execute: async () => 'written',
};

function createExecutor(): ToolExecutor {
  const registry = new ToolRegistry();
  registry.register(readTool);
  registry.register(writeTool);

  return new ToolExecutor(registry, new PermissionService());
}

describe('ToolExecutor', () => {
  it('validates input and output at execution time', async () => {
    const executor = createExecutor();

    await expect(
      executor.execute(
        'test.read',
        { value: 'hello' },
        { requestedBy: 'user' },
      ),
    ).resolves.toBe('hello');

    await expect(
      executor.execute('test.read', { value: 42 }, { requestedBy: 'user' }),
    ).rejects.toMatchObject({ code: 'TOOL_INPUT_INVALID' });
  });

  it('enforces permissions immediately before execution', async () => {
    const executor = createExecutor();

    await expect(
      executor.execute('test.write', {}, { requestedBy: 'agent' }),
    ).rejects.toMatchObject({ code: 'PERMISSION_REQUIRED' });
  });
});
