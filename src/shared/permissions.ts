export type PermissionAction =
  | 'read'
  | 'write'
  | 'execute'
  | 'control-application'
  | 'control-computer'
  | 'network';

export interface PermissionRequest {
  toolId: string;
  action: PermissionAction;
  target?: string;
  reason: string;
}

export type PermissionDecision =
  | { allowed: true; source: 'policy' | 'user' }
  | { allowed: false; reason: string }
  | {
      allowed: false;
      requiresUserApproval: true;
      reason: string;
    };

export interface PermissionPolicy {
  allowReadOnlyTools: boolean;
  requireApprovalForWrites: boolean;
  requireApprovalForExecution: boolean;
}
