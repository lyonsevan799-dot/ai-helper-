import { app } from 'electron';

import { PermissionService } from '../permissions/permissionService';
import { ProviderRegistry } from '../providers/providerRegistry';
import { ApplicationService } from '../services/applicationService';
import { ProviderService } from '../services/providerService';
import { ToolExecutor } from '../tools/toolExecutor';
import { ToolRegistry } from '../tools/toolRegistry';

export interface RelayRuntime {
  application: ApplicationService;
  providers: ProviderService;
  permissions: PermissionService;
  tools: ToolRegistry;
  toolExecutor: ToolExecutor;
}

export function createRelayRuntime(): RelayRuntime {
  const permissions = new PermissionService();
  const tools = new ToolRegistry();

  return {
    application: new ApplicationService({
      version: app.getVersion(),
      isPackaged: app.isPackaged,
      platform: process.platform,
    }),
    providers: new ProviderService(new ProviderRegistry()),
    permissions,
    tools,
    toolExecutor: new ToolExecutor(tools, permissions),
  };
}
