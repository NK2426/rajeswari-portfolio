import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Fraunces } from "next/font/google";
import "./globals.css";
import BootLoader from "@/components/BootLoader";

const sans = Inter({ subsets: ["latin"], variable: "--f-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--f-mono", display: "swap" });
const serif = Fraunces({ subsets: ["latin"], variable: "--f-serif", display: "swap" });

export const metadata: Metadata = {
  title: "Rajeswari Govindhan · Finance & Accounts, Finance PMO",
  description:
    "Rajeswari Govindhan: 20+ years in finance and accounts, financial reporting, budget and cost tracking, and project coordination. Making funds, actions and information traceable for sustainability programmes.",
};

// Applies the saved theme before first paint so there is no flash of the default theme.
const themeInit = `try{var t=localStorage.getItem('raji-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`;

// Opening loader timing: shows it before first paint, then fades it once the page has
// loaded and the animation has played at least once (shorter with reduced motion).
const bootInit = `try{var d=document.documentElement,s=Date.now(),m=matchMedia('(prefers-reduced-motion: reduce)').matches?300:2100,f=0;d.setAttribute('data-boot','on');var fin=function(){if(f)return;f=1;d.setAttribute('data-boot','done');window.__rgReady=true;dispatchEvent(new Event('rg:ready'))};var go=function(){setTimeout(fin,Math.max(0,m-(Date.now()-s)))};if(document.readyState==='complete')go();else addEventListener('load',go);setTimeout(fin,5000)}catch(e){window.__rgReady=true}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="hybrid"
      className={`${sans.variable} ${mono.variable} ${serif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <script dangerouslySetInnerHTML={{ __html: bootInit }} />
      </head>
      <body><BootLoader />{children}</body>
    </html>
  );
}
