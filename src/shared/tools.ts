import type { PermissionAction } from './permissions';

export type ToolRiskLevel = 'read' | 'low' | 'medium' | 'high';

export interface JsonSchema {
  type: 'object' | 'array' | 'string' | 'number' | 'boolean' | 'null';
  properties?: Record<string, JsonSchema>;
  required?: string[];
  items?: JsonSchema;
  additionalProperties?: boolean;
}

export interface ToolDescriptor {
  id: string;
  name: string;
  description: string;
  inputSchema: JsonSchema;
  outputSchema: JsonSchema;
  riskLevel: ToolRiskLevel;
  requiredPermissions: PermissionAction[];
}

export interface ToolExecutionContext {
  taskId?: string;
  agentId?: string;
  requestedBy: 'user' | 'agent' | 'system';
}

export interface RelayTool<TInput = unknown, TResult = unknown> {
  descriptor: ToolDescriptor;
  validateInput(input: unknown): input is TInput;
  validateOutput(output: unknown): output is TResult;
  execute(input: TInput, context: ToolExecutionContext): Promise<TResult>;
}
