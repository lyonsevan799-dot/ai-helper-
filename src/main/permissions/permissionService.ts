import type {
  PermissionDecision,
  PermissionPolicy,
  PermissionRequest,
} from '../../shared/permissions';

const defaultPolicy: PermissionPolicy = {
  allowReadOnlyTools: true,
  requireApprovalForWrites: true,
  requireApprovalForExecution: true,
};

export class PermissionService {
  public getPolicy(): PermissionPolicy {
    return { ...defaultPolicy };
  }

  public evaluate(request: PermissionRequest): PermissionDecision {
    if (request.action === 'read' && defaultPolicy.allowReadOnlyTools) {
      return { allowed: true, source: 'policy' };
    }

    if (request.action === 'write' && defaultPolicy.requireApprovalForWrites) {
      return {
        allowed: false,
        requiresUserApproval: true,
        reason: request.reason,
      };
    }

    if (
      request.action === 'execute' &&
      defaultPolicy.requireApprovalForExecution
    ) {
      return {
        allowed: false,
        requiresUserApproval: true,
        reason: request.reason,
      };
    }

    return {
      allowed: false,
      reason: `Permission is not available for action: ${request.action}`,
    };
  }
}
