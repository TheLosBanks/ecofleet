// Shared thin-line icon set (R3). Inherits currentColor; sized by className.

function Base({ children, className = "h-6 w-6" }: { children: React.ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {children}
    </svg>
  );
}

export function Icon({ name, className }: { name: string; className?: string }) {
  const paths: Record<string, React.ReactNode> = {
    // Industries
    plane: (
      <path d="M10.5 13.5 3 11l1.5-1.5 6.5 1 5-5a1.8 1.8 0 0 1 2.5 2.5l-5 5 1 6.5L13 21l-2.5-7.5z" />
    ),
    city: (
      <>
        <path d="M3 21h18" />
        <path d="M5 21V9h5v12" />
        <path d="M14 21V4h5v17" />
        <path d="M7 12h.01M7 15h.01M16 8h.01M16 11h.01M16 14h.01" />
      </>
    ),
    health: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M12 8.5v7M8.5 12h7" />
      </>
    ),
    grad: (
      <>
        <path d="m12 5 10 4.5-10 4.5L2 9.5 12 5z" />
        <path d="M6.5 11.5V16c0 1.2 2.5 2.5 5.5 2.5s5.5-1.3 5.5-2.5v-4.5" />
      </>
    ),
    parking: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M9.5 16.5v-9H13a2.75 2.75 0 0 1 0 5.5H9.5" />
      </>
    ),
    building: (
      <>
        <path d="M4 21h16" />
        <path d="M6 21V5.5L14 3v18" />
        <path d="M14 8.5 18 10v11" />
        <path d="M9 8h.01M9 11.5h.01M9 15h.01" />
      </>
    ),
    // Capabilities
    eye: (
      <>
        <path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z" />
        <circle cx="12" cy="12" r="2.6" />
      </>
    ),
    gauge: (
      <>
        <path d="M4 18a8.5 8.5 0 1 1 16 0" />
        <path d="m12 14 4-4.5" />
        <circle cx="12" cy="14" r="1.4" />
      </>
    ),
    wrench: (
      <path d="M14.5 6.5a4.5 4.5 0 0 0-6 6L3 18l3 3 5.5-5.5a4.5 4.5 0 0 0 6-6L14 13l-3-3 3.5-3.5z" />
    ),
    handshake: (
      <>
        <path d="m3 11 4-4 5 1 5-1 4 4" />
        <path d="m7.5 13.5 3 3a1.6 1.6 0 0 0 2.3 0l4.7-4.7" />
        <path d="m10 16.5 1.8 1.8a1.6 1.6 0 0 0 2.2 0" />
      </>
    ),
    cycle: (
      <>
        <path d="M20 12a8 8 0 1 1-2.3-5.6" />
        <path d="M20 3v4h-4" />
      </>
    ),
    report: (
      <>
        <rect x="4.5" y="3.5" width="15" height="17" rx="1.5" />
        <path d="M8.5 15.5v-3M12 15.5V8.5M15.5 15.5v-5" />
      </>
    ),
    check: <path d="m4.5 12.5 4.5 4.5L19.5 6.5" />,
  };
  return <Base className={className}>{paths[name] ?? paths.check}</Base>;
}
