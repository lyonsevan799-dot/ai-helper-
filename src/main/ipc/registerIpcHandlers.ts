import { ipcMain } from 'electron';
import { z } from 'zod';

import { RelayServiceError, type RelayResponse } from '../../shared/errors';
import { IPC_CHANNELS } from '../../shared/ipc';
import type { PermissionPolicy } from '../../shared/permissions';
import type { ProviderDescriptor } from '../../shared/providers';
import type { RuntimeStatus } from '../../shared/runtime';
import type { RelayRuntime } from '../runtime/createRelayRuntime';
import { parseNoInput } from './validation';

function toErrorResponse(error: unknown): RelayResponse<never> {
  if (error instanceof RelayServiceError) {
    return {
      ok: false,
      error: {
        code: error.code,
        message: error.message,
        details: error.details,
      },
    };
  }

  if (error instanceof z.ZodError) {
    return {
      ok: false,
      error: {
        code: 'INVALID_REQUEST',
        message: 'The IPC request was invalid.',
        details: error.issues,
      },
    };
  }

  return {
    ok: false,
    error: {
      code: 'INTERNAL_ERROR',
      message: 'Relay could not complete the request.',
    },
  };
}

function success<T>(data: T): RelayResponse<T> {
  return { ok: true, data };
}

export function registerIpcHandlers(runtime: RelayRuntime): void {
  ipcMain.handle(IPC_CHANNELS.runtimeGetStatus, (_event, input: unknown) => {
    try {
      parseNoInput(input);
      return success<RuntimeStatus>(runtime.application.getRuntimeStatus());
    } catch (error: unknown) {
      return toErrorResponse(error);
    }
  });

  ipcMain.handle(IPC_CHANNELS.providersList, (_event, input: unknown) => {
    try {
      parseNoInput(input);
      return success<ProviderDescriptor[]>(runtime.providers.listProviders());
    } catch (error: unknown) {
      return toErrorResponse(error);
    }
  });

  ipcMain.handle(
    IPC_CHANNELS.permissionsGetPolicy,
    (_event, input: unknown) => {
      try {
        parseNoInput(input);
        return success<PermissionPolicy>(runtime.permissions.getPolicy());
      } catch (error: unknown) {
        return toErrorResponse(error);
      }
    },
  );
}
