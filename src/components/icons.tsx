type IconName = "github" | "arrow" | "upRight" | "code" | "pin" | "mail" | "close" | "linkedin" | "file" | "layers" | "spark";
const paths: Record<IconName, React.ReactNode> = {
  github: <><path d="M9 19c-4 1-4-2-6-2m12 5v-4a3.5 3.5 0 0 0-1-2.7c3.3-.4 6.8-1.6 6.8-7.2A5.6 5.6 0 0 0 19.3 4c.2-.7.7-2.5-.2-4 0 0-1.4-.4-4.5 1.7a15.7 15.7 0 0 0-8 0C3.5-.4 2.1 0 2.1 0c-.9 1.5-.4 3.3-.2 4A5.6 5.6 0 0 0 .4 7.1c0 5.6 3.5 6.8 6.8 7.2A3.5 3.5 0 0 0 6 17v5" transform="translate(2 1) scale(.9)"/></>,
  arrow: <><path d="M4 12h15M13 6l6 6-6 6"/></>,
  upRight: <><path d="M6 18 18 6M8 6h10v10"/></>,
  code: <><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 20"/></>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7m0-10v.2M12 17v-7m0 3c0-4 5-4 5 0v4"/></>,
  file: <><path d="M6 3h8l5 5v13H6zM14 3v6h5M9 13h7m-7 4h7"/></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/></>,
  spark: <><path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z"/></>,
};
export function Icon({name, size = 20}: {name: IconName; size?: number}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

