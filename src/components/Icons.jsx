function SvgIcon({ size = 16, className = "", children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export function ArrowUpRightIcon({ size = 15, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="M7 17L17 7M9 7h8v8" />
    </SvgIcon>
  );
}

export function ArrowDownIcon({ size = 15, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="M12 5v14M6 13l6 6 6-6" />
    </SvgIcon>
  );
}

export function ArrowUpIcon({ size = 16, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="M12 19V5M6 11l6-6 6 6" />
    </SvgIcon>
  );
}

export function MenuIcon({ size = 20, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </SvgIcon>
  );
}

export function CloseIcon({ size = 18, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="M6 6l12 12M18 6L6 18" />
    </SvgIcon>
  );
}

export function FileIcon({ size = 15, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="M14 3H6v18h12V9l-4-6z" />
      <path d="M14 3v6h4" />
    </SvgIcon>
  );
}

export function DownloadIcon({ size = 16, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
    </SvgIcon>
  );
}

export function MailIcon({ size = 17, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <rect x="3" y="5" width="18" height="14" />
      <path d="M3 7l9 6 9-6" />
    </SvgIcon>
  );
}

export function PhoneIcon({ size = 17, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z" />
    </SvgIcon>
  );
}

export function PinIcon({ size = 17, className = "" }) {
  return (
    <SvgIcon size={size} className={className}>
      <path d="M12 21s6-5.2 6-11a6 6 0 10-12 0c0 5.8 6 11 6 11z" />
      <circle cx="12" cy="10" r="2" />
    </SvgIcon>
  );
}
