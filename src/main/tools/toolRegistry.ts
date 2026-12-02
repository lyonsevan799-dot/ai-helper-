import type { RelayTool, ToolDescriptor } from '../../shared/tools';

export class ToolRegistry {
  private readonly tools = new Map<string, RelayTool>();

  public register(tool: RelayTool): void {
    const toolId = tool.descriptor.id;

    if (this.tools.has(toolId)) {
      throw new Error(`Tool is already registered: ${toolId}`);
    }

    this.tools.set(toolId, tool);
  }

  public get(toolId: string): RelayTool | undefined {
    return this.tools.get(toolId);
  }

  public list(): ToolDescriptor[] {
    return [...this.tools.values()].map((tool) => tool.descriptor);
  }
}
