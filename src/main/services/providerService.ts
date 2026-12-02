import type { ProviderDescriptor } from '../../shared/providers';
import { ProviderRegistry } from '../providers/providerRegistry';

const plannedProviders: ProviderDescriptor[] = [
  {
    id: 'openai',
    name: 'ChatGPT',
    status: 'not-configured',
    capabilities: ['text-generation', 'vision', 'tool-calling'],
  },
  {
    id: 'anthropic',
    name: 'Claude',
    status: 'not-configured',
    capabilities: ['text-generation', 'vision', 'tool-calling'],
  },
  {
    id: 'google',
    name: 'Gemini',
    status: 'not-configured',
    capabilities: ['text-generation', 'vision', 'embeddings', 'tool-calling'],
  },
];

export class ProviderService {
  public constructor(private readonly registry: ProviderRegistry) {}

  public listProviders(): ProviderDescriptor[] {
    const registeredProviders = new Map(
      this.registry.list().map((provider) => [provider.id, provider]),
    );

    return plannedProviders.map(
      (provider) => registeredProviders.get(provider.id) ?? provider,
    );
  }
}
