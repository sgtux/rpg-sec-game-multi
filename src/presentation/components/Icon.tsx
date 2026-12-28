import type { ReactNode } from 'react';
import type { IconName } from '@/domain/entities/Card';

export const ICONS: Record<IconName, ReactNode> = {
  mail: <><rect x="9" y="18" width="46" height="30" rx="4"/><path d="M9 22l23 17 23-17"/><path d="M46 6v9a4 4 0 1 1-4-4"/></>,
  lock: <><rect x="15" y="28" width="34" height="26" rx="4"/><path d="M22 28v-6a10 10 0 0 1 20 0v6"/><circle cx="32" cy="41" r="3"/></>,
  server: <><rect x="10" y="10" width="44" height="13" rx="3"/><rect x="10" y="26" width="44" height="13" rx="3"/><rect x="10" y="42" width="44" height="13" rx="3"/><path d="M18 16.5h.01M18 32.5h.01M18 48.5h.01M30 16.5h16M30 32.5h16M30 48.5h16"/></>,
  bug: <><ellipse cx="32" cy="38" rx="12" ry="16"/><circle cx="32" cy="17" r="6"/><path d="M32 24v30M20 32l-10-5M44 32l10-5M20 44l-10 5M44 44l10 5M27 12l-5-6M37 12l5-6"/></>,
  money: <><circle cx="32" cy="32" r="22"/><path d="M32 18v28M39 25c-2-4-14-4-14 2s14 3 14 9-12 5-14 1"/></>,
  skull: <><path d="M14 30a18 18 0 0 1 36 0v8l-5 3v8H19v-8l-5-3z"/><circle cx="25" cy="32" r="4"/><circle cx="39" cy="32" r="4"/><path d="M28 50v-6M32 50v-6M36 50v-6"/></>,
  shield: <><path d="M32 7l21 8v16c0 13-9 22-21 26-12-4-21-13-21-26V15z"/><path d="M22 32l7 7 13-14"/></>,
  key: <><circle cx="21" cy="32" r="11"/><path d="M32 32h23M46 32v9M54 32v7"/><circle cx="21" cy="32" r="3"/></>,
  wifi: <><path d="M9 25a32 32 0 0 1 46 0M17 33a21 21 0 0 1 30 0M25 41a10 10 0 0 1 14 0"/><circle cx="32" cy="50" r="2.5"/></>,
  chat: <><path d="M10 13h44v28H30l-11 11V41H10z"/><path d="M22 27h.01M32 27h.01M42 27h.01"/></>,
  search: <><circle cx="27" cy="27" r="16"/><path d="M39 39l16 16"/><path d="M20 27h14M27 20v14" opacity=".6"/></>,
  terminal: <><rect x="7" y="11" width="50" height="42" rx="5"/><path d="M16 26l10 8-10 8M31 43h16"/></>,
  book: <><path d="M9 13h19a7 7 0 0 1 4 6v34a7 7 0 0 0-4-5H9zM55 13H36a7 7 0 0 0-4 6v34a7 7 0 0 1 4-5h19z"/></>,
  siren: <><path d="M17 44V32a15 15 0 0 1 30 0v12"/><rect x="11" y="44" width="42" height="9" rx="2"/><path d="M32 8v5M12 16l4 4M52 16l-4 4M32 32v-6"/></>,
  nodes: <><circle cx="32" cy="32" r="7"/><circle cx="12" cy="14" r="5"/><circle cx="52" cy="14" r="5"/><circle cx="12" cy="50" r="5"/><circle cx="52" cy="50" r="5"/><path d="M16 17l11 10M48 17L37 27M16 47l11-10M48 47L37 37"/></>,
  file: <><path d="M14 6h26l12 12v40H14z"/><path d="M40 6v12h12M22 30h20M22 38h20M22 46h12"/></>,
  usb: <><rect x="20" y="7" width="24" height="17" rx="2"/><path d="M27 14h.01M37 14h.01"/><rect x="14" y="24" width="36" height="33" rx="5"/><path d="M26 36h12M26 44h12"/></>,
  mic: <><rect x="24" y="7" width="16" height="28" rx="8"/><path d="M15 29a17 17 0 0 0 34 0M32 46v10M23 56h18"/></>,
};

export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}
