export type OperatingSystem = 'win32' | 'darwin' | 'linux';

export interface RuntimeStatus {
  isRunning: boolean;
  platform: OperatingSystem;
  version: string;
  isPackaged: boolean;
}
