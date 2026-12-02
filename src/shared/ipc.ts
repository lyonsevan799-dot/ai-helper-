import type { RelayResponse } from './errors';
import type { PermissionPolicy } from './permissions';
import type { ProviderDescriptor } from './providers';
import type { RuntimeStatus } from './runtime';

export const IPC_CHANNELS = {
  runtimeGetStatus: 'runtime:get-status',
  providersList: 'providers:list',
  permissionsGetPolicy: 'permissions:get-policy',
} as const;

export interface RelayApi {
  runtime: {
    getStatus(): Promise<RelayResponse<RuntimeStatus>>;
  };
  providers: {
    list(): Promise<RelayResponse<ProviderDescriptor[]>>;
  };
  permissions: {
    getPolicy(): Promise<RelayResponse<PermissionPolicy>>;
  };
}
