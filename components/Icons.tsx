const base = { width: 20, height: 20, viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export const Arrow = () => <svg {...base}><path d="M5 15 15 5M7 5h8v8" /></svg>;
export const Play = () => <svg {...base} fill="currentColor" stroke="none"><path d="M6.5 4.6v10.8c0 .6.7 1 1.2.7l8.4-5.4c.5-.3.5-1 0-1.4L7.7 3.9c-.5-.3-1.2 0-1.2.7Z" /></svg>;
export const Pause = () => <svg {...base} strokeWidth={2.4}><path d="M7 5v10M13 5v10" /></svg>;
export const Left = () => <svg {...base}><path d="m12 4-6 6 6 6" /></svg>;
export const Right = () => <svg {...base}><path d="m8 4 6 6-6 6" /></svg>;
export const Plus = () => <svg {...base} className="plus"><path d="M10 3v14M3 10h14" /></svg>;
export const Close = () => <svg {...base}><path d="m5 5 10 10M15 5 5 15" /></svg>;

export const Mark = () => (
  <svg className="mark" viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="20" r="20" fill="#0a0c14" />
    <path d="M13 11h15v5.5h-9v4h7V26h-7v4h-6z" fill="#fff" />
    <path d="m27.5 22.2 5 3.2-5 3.2z" fill="#4d7dff" />
  </svg>
);
