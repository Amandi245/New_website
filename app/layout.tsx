import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'Oxaley — Crafting narrative through design',description:'Independent creative design studio.'};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {return <html lang="en"><body>{children}</body></html>}
