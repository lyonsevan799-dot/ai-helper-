import { contextBridge, ipcRenderer } from 'electron';

import { IPC_CHANNELS, type RelayApi } from '../shared/ipc';

const relayApi: RelayApi = {
  runtime: {
    getStatus: () => ipcRenderer.invoke(IPC_CHANNELS.runtimeGetStatus),
  },
  providers: {
    list: () => ipcRenderer.invoke(IPC_CHANNELS.providersList),
  },
  permissions: {
    getPolicy: () => ipcRenderer.invoke(IPC_CHANNELS.permissionsGetPolicy),
  },
};

contextBridge.exposeInMainWorld('relay', relayApi);
