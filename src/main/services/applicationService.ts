import type { OperatingSystem, RuntimeStatus } from '../../shared/runtime';

export interface ApplicationMetadata {
  version: string;
  isPackaged: boolean;
  platform: NodeJS.Platform;
}

export class ApplicationService {
  public constructor(private readonly metadata: ApplicationMetadata) {}

  public getRuntimeStatus(): RuntimeStatus {
    return {
      isRunning: true,
      platform: this.toOperatingSystem(this.metadata.platform),
      version: this.metadata.version,
      isPackaged: this.metadata.isPackaged,
    };
  }

  private toOperatingSystem(platform: NodeJS.Platform): OperatingSystem {
    if (platform === 'win32' || platform === 'darwin') {
      return platform;
    }

    return 'linux';
  }
}
