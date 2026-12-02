export type ProviderCapability =
  | 'text-generation'
  | 'image-generation'
  | 'video-generation'
  | 'audio-generation'
  | 'vision'
  | 'embeddings'
  | 'tool-calling'
  | 'streaming'
  | 'structured-output';

export type ProviderStatus = 'available' | 'not-configured' | 'disabled';

export interface ProviderDescriptor {
  id: string;
  name: string;
  status: ProviderStatus;
  capabilities: ProviderCapability[];
}

export interface ProviderModel {
  id: string;
  displayName: string;
  capabilities: ProviderCapability[];
}

export interface ProviderMessage {
  role: 'system' | 'user' | 'assistant' | 'tool';
  content: string;
}

export interface ProviderRequest {
  model: string;
  messages: ProviderMessage[];
  temperature?: number;
  maxTokens?: number;
}

export type ProviderEvent =
  | { type: 'text-delta'; text: string }
  | { type: 'completed' }
  | { type: 'error'; message: string };

export interface ProviderAdapter {
  readonly descriptor: ProviderDescriptor;

  listModels(): Promise<ProviderModel[]>;

  generate(
    request: ProviderRequest,
    signal?: AbortSignal,
  ): AsyncIterable<ProviderEvent>;
}
