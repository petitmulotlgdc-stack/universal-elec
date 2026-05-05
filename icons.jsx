// Custom icon set — consistent stroke-based geometry, 24×24 grid
const Icon = ({ name, size = 22, stroke = 1.6, color = "currentColor", style }) => {
  const props = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: stroke, strokeLinecap: "round", strokeLinejoin: "round", style };
  switch (name) {
    case "bolt": return <svg {...props}><path d="M13 3 L5 14 L11 14 L10 21 L18 10 L12 10 Z" /></svg>;
    case "circuit": return <svg {...props}><circle cx="6" cy="6" r="2.2" /><circle cx="18" cy="18" r="2.2" /><path d="M8 6 L18 6 L18 16" /><path d="M6 8 L6 18 L16 18" /></svg>;
    case "drop": return <svg {...props}><path d="M12 3 C12 3 5 11 5 15 a7 7 0 0 0 14 0 C19 11 12 3 12 3 Z" /><path d="M9 15 a3 3 0 0 0 3 3" /></svg>;
    case "pipe": return <svg {...props}><path d="M3 8 L11 8 L11 16 L21 16" /><circle cx="11" cy="8" r="1" fill={color}/><circle cx="11" cy="16" r="1" fill={color}/></svg>;
    case "wrench": return <svg {...props}><path d="M14.5 3.5 a4 4 0 0 0-5 5 L3 15 L9 21 L15.5 14.5 a4 4 0 0 0 5-5 L17 13 L13 9 Z"/></svg>;
    case "shield": return <svg {...props}><path d="M12 3 L4 6 V12 C4 17 8 20 12 21 C16 20 20 17 20 12 V6 Z" /><path d="M9 12 l2 2 l4-4"/></svg>;
    case "phone": return <svg {...props}><path d="M5 3 H8 L10 8 L7.5 9.5 a11 11 0 0 0 5 5 L14 12 L19 14 V17 a2 2 0 0 1-2 2 A14 14 0 0 1 3 5 a2 2 0 0 1 2-2 Z"/></svg>;
    case "clock": return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="M12 7 V12 L15 14"/></svg>;
    case "pin": return <svg {...props}><path d="M12 21 S5 14 5 9 a7 7 0 0 1 14 0 C19 14 12 21 12 21 Z"/><circle cx="12" cy="9" r="2.5"/></svg>;
    case "mail": return <svg {...props}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7 L12 13 L21 7"/></svg>;
    case "arrow-right": return <svg {...props}><path d="M5 12 H19"/><path d="M13 6 L19 12 L13 18"/></svg>;
    case "arrow-up-right": return <svg {...props}><path d="M7 17 L17 7"/><path d="M9 7 H17 V15"/></svg>;
    case "check": return <svg {...props}><path d="M5 12 L10 17 L19 7"/></svg>;
    case "plus": return <svg {...props}><path d="M12 5 V19"/><path d="M5 12 H19"/></svg>;
    case "minus": return <svg {...props}><path d="M5 12 H19"/></svg>;
    case "x": return <svg {...props}><path d="M6 6 L18 18"/><path d="M18 6 L6 18"/></svg>;
    case "search": return <svg {...props}><circle cx="11" cy="11" r="6"/><path d="M16 16 L21 21"/></svg>;
    case "cart": return <svg {...props}><path d="M3 4 H6 L8 17 H19 L21 8 H7"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/></svg>;
    case "user": return <svg {...props}><circle cx="12" cy="8" r="4"/><path d="M4 21 a8 8 0 0 1 16 0"/></svg>;
    case "lock": return <svg {...props}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11 V7 a4 4 0 0 1 8 0 V11"/></svg>;
    case "shield-check": return <svg {...props}><path d="M12 3 L4 6 V12 C4 17 8 20 12 21 C16 20 20 17 20 12 V6 Z"/><path d="M9 12 L11 14 L15 10"/></svg>;
    case "card": return <svg {...props}><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10 H21"/><path d="M7 15 H10"/></svg>;
    case "truck": return <svg {...props}><path d="M3 7 H14 V16 H3 Z"/><path d="M14 10 H18 L21 13 V16 H14"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>;
    case "tag": return <svg {...props}><path d="M3 12 V4 H11 L21 14 L13 22 Z"/><circle cx="7" cy="8" r="1.4" fill={color}/></svg>;
    case "google": return <svg width={size} height={size} viewBox="0 0 24 24"><path fill="#4285F4" d="M23 12.27c0-.78-.07-1.53-.2-2.27H12v4.51h6.16c-.27 1.4-1.07 2.59-2.28 3.39v2.82h3.69C21.7 18.91 23 15.85 23 12.27z"/><path fill="#34A853" d="M12 23c3.08 0 5.66-1.02 7.55-2.78l-3.69-2.82c-1.02.69-2.34 1.1-3.86 1.1-2.97 0-5.49-2-6.39-4.69H1.83v2.91A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.61 13.81a6.6 6.6 0 0 1 0-3.62V7.28H1.83a11 11 0 0 0 0 9.44z"/><path fill="#EA4335" d="M12 5.5c1.67 0 3.18.58 4.36 1.7l3.27-3.27C17.66 2.07 15.08 1 12 1A11 11 0 0 0 1.83 7.28L5.61 10.19C6.51 7.5 9.03 5.5 12 5.5z"/></svg>;
    case "stripe": return <svg width={size} height={size} viewBox="0 0 60 25"><path fill="#635BFF" d="M59.64 14.28c0-2.91-1.41-5.21-4.1-5.21S51 11.37 51 14.26c0 3.42 1.93 5.16 4.84 5.16 1.42 0 2.49-.32 3.3-.78v-2.4a6.32 6.32 0 0 1-2.92.65c-1.16 0-2.18-.4-2.31-1.81h5.82c0-.16.02-.8.02-1.1l-.01-.7zm-5.88-1.1c0-1.36.83-1.92 1.59-1.92.74 0 1.52.56 1.52 1.92h-3.11zM47.04 9.07c-1.17 0-1.92.55-2.34 .94l-.16-.74h-2.62v13.34l2.98-.63v-3.23c.43.31 1.07.76 2.13.76 2.16 0 4.13-1.74 4.13-5.27-.01-3.23-2-5.17-4.12-5.17zm-.71 7.94c-.71 0-1.13-.25-1.42-.56l-.02-4.45c.31-.34.75-.59 1.44-.59 1.1 0 1.86 1.23 1.86 2.79 0 1.6-.75 2.81-1.86 2.81zm-9.91-7.94l-2.99.63v9.96l2.98-.63V9.07zm-2.99-.93c0-.96.76-1.71 1.66-1.71.92 0 1.66.75 1.66 1.71 0 .94-.76 1.71-1.66 1.71-.91 0-1.66-.77-1.66-1.71zm-3.35 1.81l-.19-.88H27.34v9.96l2.98-.63v-6.74c.7-.92 1.9-.75 2.27-.62V9.07c-.39-.14-1.78-.4-2.51 .89zm-5.56-3.26l-2.91.62-.01 9.55c0 1.76 1.32 3.06 3.09 3.06.98 0 1.69-.18 2.08-.4v-2.43c-.38.16-2.27.71-2.27-1.05V11.6h2.27V9.07h-2.27l.02-2.83zM18.97 11.84c0-.46.38-.64.99-.64.89 0 2.02.27 2.91.75V9.16a7.7 7.7 0 0 0-2.91-.54c-2.39 0-3.97 1.25-3.97 3.32 0 3.24 4.46 2.72 4.46 4.13 0 .55-.48.74-1.13.74-.97 0-2.21-.4-3.19-.93v2.85a8.07 8.07 0 0 0 3.19 .67c2.44 0 4.13-1.05 4.13-3.31-.01-3.49-4.48-2.85-4.48-4.25z"/></svg>;
    case "verified": return <svg {...props}><path d="M12 2 L14 4.5 L17.5 4.2 L18.5 7.5 L21.5 9 L20.5 12 L21.5 15 L18.5 16.5 L17.5 19.8 L14 19.5 L12 22 L10 19.5 L6.5 19.8 L5.5 16.5 L2.5 15 L3.5 12 L2.5 9 L5.5 7.5 L6.5 4.2 L10 4.5 Z"/><path d="M9 12 L11 14 L15 10"/></svg>;
    case "compass": return <svg {...props}><circle cx="12" cy="12" r="9"/><path fill={color} stroke="none" d="M16 8 L13 13 L8 16 L11 11 Z"/></svg>;
    case "ruler": return <svg {...props}><rect x="3" y="9" width="18" height="6" rx="1"/><path d="M7 9 V12 M11 9 V12 M15 9 V12 M19 9 V12"/></svg>;
    case "spark": return <svg {...props}><path d="M12 3 V8 M12 16 V21 M3 12 H8 M16 12 H21 M5.6 5.6 L8 8 M16 16 L18.4 18.4 M5.6 18.4 L8 16 M16 8 L18.4 5.6"/></svg>;
    case "arrow-down": return <svg {...props}><path d="M12 5 V19"/><path d="M6 13 L12 19 L18 13"/></svg>;
    default: return null;
  }
};

window.Icon = Icon;
