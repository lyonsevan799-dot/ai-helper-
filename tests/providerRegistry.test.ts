import { describe, expect, it } from 'vitest';

import { ProviderRegistry } from '../src/main/providers/providerRegistry';
import type { ProviderAdapter } from '../src/shared/providers';

const provider: ProviderAdapter = {
  descriptor: {
    id: 'test-provider',
    name: 'Test Provider',
    status: 'available',
    capabilities: ['text-generation'],
  },
  listModels: async () => [],
  async *generate() {
    yield { type: 'completed' };
  },
};

describe('ProviderRegistry', () => {
  it('registers and lists provider descriptors', () => {
    const registry = new ProviderRegistry();

    registry.register(provider);

    expect(registry.list()).toEqual([provider.descriptor]);
  });

  it('rejects duplicate provider IDs', () => {
    const registry = new ProviderRegistry();
    registry.register(provider);

    expect(() => registry.register(provider)).toThrow(
      'Provider is already registered: test-provider',
    );
  });
});
