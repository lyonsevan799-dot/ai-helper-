import type {
  ProviderAdapter,
  ProviderDescriptor,
} from '../../shared/providers';

export class ProviderRegistry {
  private readonly adapters = new Map<string, ProviderAdapter>();

  public register(adapter: ProviderAdapter): void {
    const providerId = adapter.descriptor.id;

    if (this.adapters.has(providerId)) {
      throw new Error(`Provider is already registered: ${providerId}`);
    }

    this.adapters.set(providerId, adapter);
  }

  public list(): ProviderDescriptor[] {
    return [...this.adapters.values()].map((adapter) => adapter.descriptor);
  }

  public get(providerId: string): ProviderAdapter | undefined {
    return this.adapters.get(providerId);
  }
}
