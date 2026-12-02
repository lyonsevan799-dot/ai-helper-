import type { ReactElement } from 'react';

import type { ProviderDescriptor } from '../../shared/providers';
import { StatusBadge } from './StatusBadge';

interface ConnectionCardProps {
  provider: ProviderDescriptor;
}

export function ConnectionCard({
  provider,
}: ConnectionCardProps): ReactElement {
  const icon = provider.name.charAt(0).toUpperCase();

  return (
    <div className="agent">
      <div className="agent-icon">{icon}</div>
      <div className="agent-info">
        <strong>{provider.name}</strong>
        <span>{provider.id}</span>
      </div>
      <StatusBadge status={provider.status} />
    </div>
  );
}
