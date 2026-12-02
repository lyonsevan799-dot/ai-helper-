import { useEffect, useState } from 'react';

import type { ProviderDescriptor } from '../../shared/providers';
import type { RuntimeStatus } from '../../shared/runtime';

interface RelayRuntimeState {
  providers: ProviderDescriptor[];
  runtimeStatus?: RuntimeStatus;
  isLoading: boolean;
  error?: string;
}

export function useRelayRuntime(): RelayRuntimeState {
  const [state, setState] = useState<RelayRuntimeState>({
    providers: [],
    isLoading: true,
  });

  useEffect(() => {
    let isMounted = true;

    async function loadRuntime(): Promise<void> {
      const [statusResponse, providersResponse] = await Promise.all([
        window.relay.runtime.getStatus(),
        window.relay.providers.list(),
      ]);

      if (!isMounted) {
        return;
      }

      if (!statusResponse.ok) {
        setState({
          providers: [],
          isLoading: false,
          error: statusResponse.error.message,
        });
        return;
      }

      if (!providersResponse.ok) {
        setState({
          providers: [],
          runtimeStatus: statusResponse.data,
          isLoading: false,
          error: providersResponse.error.message,
        });
        return;
      }

      setState({
        providers: providersResponse.data,
        runtimeStatus: statusResponse.data,
        isLoading: false,
      });
    }

    void loadRuntime().catch((error: unknown) => {
      if (isMounted) {
        setState({
          providers: [],
          isLoading: false,
          error: error instanceof Error ? error.message : 'Unknown error',
        });
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  return state;
}
