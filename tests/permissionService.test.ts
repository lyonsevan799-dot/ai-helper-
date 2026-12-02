import { describe, expect, it } from 'vitest';

import { PermissionService } from '../src/main/permissions/permissionService';

describe('PermissionService', () => {
  it('allows read actions under the default policy', () => {
    const service = new PermissionService();

    expect(
      service.evaluate({
        toolId: 'test.read',
        action: 'read',
        reason: 'Read test data.',
      }),
    ).toEqual({ allowed: true, source: 'policy' });
  });

  it('requires approval for write actions', () => {
    const service = new PermissionService();

    expect(
      service.evaluate({
        toolId: 'test.write',
        action: 'write',
        reason: 'Write test data.',
      }),
    ).toEqual({
      allowed: false,
      requiresUserApproval: true,
      reason: 'Write test data.',
    });
  });
});
