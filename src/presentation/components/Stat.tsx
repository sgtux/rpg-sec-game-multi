import type { ReactNode } from 'react';

export function Stat({ label, children }: { label: string; children: ReactNode }) {
  return <div className="stat"><b>{children}</b><span>{label}</span></div>;
}
