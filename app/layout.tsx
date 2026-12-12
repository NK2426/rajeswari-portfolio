import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Fraunces } from "next/font/google";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--f-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--f-mono", display: "swap" });
const serif = Fraunces({ subsets: ["latin"], variable: "--f-serif", display: "swap" });

export const metadata: Metadata = {
  title: "Rajeswari Govindhan · Finance, PMO and Analytics",
  description:
    "Rajeswari Govindhan: 20+ years across accounting, NGO programme coordination, people operations and HRIS & analytics. Making funds, actions and information traceable for sustainability programmes.",
};

// Applies the saved theme before first paint so there is no flash of the default theme.
const themeInit = `try{var t=localStorage.getItem('raji-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`;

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
      </head>
      <body>{children}</body>
    </html>
  );
}
