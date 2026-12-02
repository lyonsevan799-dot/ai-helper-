import type { ReactElement } from 'react';

interface StatusBadgeProps {
  status: string;
}

export function StatusBadge({ status }: StatusBadgeProps): ReactElement {
  return <span className="tag">{status}</span>;
}
