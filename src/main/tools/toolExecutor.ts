import { RelayServiceError } from '../../shared/errors';
import type { PermissionRequest } from '../../shared/permissions';
import type { RelayTool, ToolExecutionContext } from '../../shared/tools';
import { PermissionService } from '../permissions/permissionService';
import { ToolRegistry } from './toolRegistry';

export class ToolExecutor {
  public constructor(
    private readonly registry: ToolRegistry,
    private readonly permissions: PermissionService,
  ) {}

  public async execute(
    toolId: string,
    input: unknown,
    context: ToolExecutionContext,
  ): Promise<unknown> {
    const tool = this.registry.get(toolId);

    if (!tool) {
      throw new RelayServiceError('TOOL_NOT_FOUND', `Unknown tool: ${toolId}`);
    }

    if (!tool.validateInput(input)) {
      throw new RelayServiceError(
        'TOOL_INPUT_INVALID',
        `Invalid input for tool: ${toolId}`,
      );
    }

    for (const action of tool.descriptor.requiredPermissions) {
      const request: PermissionRequest = {
        toolId,
        action,
        reason: `Tool ${tool.descriptor.name} requested ${action} permission.`,
      };
      const decision = this.permissions.evaluate(request);

      if (!decision.allowed) {
        throw new RelayServiceError(
          'requiresUserApproval' in decision
            ? 'PERMISSION_REQUIRED'
            : 'PERMISSION_DENIED',
          decision.reason,
        );
      }
    }

    const result = await this.executeTool(tool, input, context);

    if (!tool.validateOutput(result)) {
      throw new RelayServiceError(
        'TOOL_OUTPUT_INVALID',
        `Invalid output from tool: ${toolId}`,
      );
    }

    return result;
  }

  private async executeTool(
    tool: RelayTool,
    input: unknown,
    context: ToolExecutionContext,
  ): Promise<unknown> {
    return tool.execute(input, context);
  }
}
