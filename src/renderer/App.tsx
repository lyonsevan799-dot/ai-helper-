import type { ReactElement } from 'react';

import { ConnectionCard } from './components/ConnectionCard';
import { Navigation } from './components/Navigation';
import { StatusBadge } from './components/StatusBadge';
import { useRelayRuntime } from './hooks/useRelayRuntime';

export function App(): ReactElement {
  const { providers, runtimeStatus, error, isLoading } = useRelayRuntime();

  return (
    <div className="app">
      <Navigation />

      <main className="main">
        <header className="topbar">
          <span>Workspace / Overview</span>
          <div className="profile">R</div>
        </header>

        <section className="content">
          <div className="welcome">
            <div className="eyebrow">UNIVERSAL AI CONNECTOR</div>
            <h1>
              Your AI.
              <br />
              Your computer.
            </h1>
            <p>
              Connect your favourite AI agents to one universal computer
              interface.
            </p>
          </div>

          <div className="section-heading">
            <h2>AI connections</h2>
            <span>{providers.length} providers available</span>
          </div>

          {isLoading ? (
            <p>Loading Relay connections...</p>
          ) : providers.length > 0 ? (
            <div className="agents">
              {providers.map((provider) => (
                <ConnectionCard key={provider.id} provider={provider} />
              ))}
            </div>
          ) : (
            <div className="agent">
              <div className="agent-info">
                <strong>No providers configured</strong>
                <span>
                  Provider adapters can be added in a later milestone.
                </span>
              </div>
              <StatusBadge status="Not connected" />
            </div>
          )}

          {error ? <p role="alert">{error}</p> : null}

          <div className="section-heading computer-heading">
            <h2>Computer connection</h2>
          </div>

          <div className="computer-card">
            <div className="computer-icon">▣</div>
            <div>
              <strong>No computer connected</strong>
              <p>Computer control is not enabled in this milestone.</p>
            </div>
            <StatusBadge status="Offline" />
          </div>

          <footer>
            Relay · Universal AI computer connector
            {runtimeStatus ? ` · ${runtimeStatus.platform}` : ''}
          </footer>
        </section>
      </main>
    </div>
  );
}
