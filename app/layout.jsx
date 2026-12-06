import { Geist, Geist_Mono } from "next/font/google";
import Providers from "./providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Funwave Admin",
  description: "Funwave admin panel with role-based access",
};

const themeBootScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t)}else{document.documentElement.setAttribute("data-theme","dark")}var colors={emerald:["#10b981","#059669","#d1fae5","#065f46"],blue:["#0095ff","#0086e6","#dbeafe","#0b4f8a"],violet:["#8b5cf6","#7c3aed","#ede9fe","#5b21b6"],rose:["#f43f5e","#e11d48","#ffe4e6","#9f1239"],orange:["#f97316","#ea580c","#ffedd5","#9a3412"],slate:["#64748b","#475569","#e2e8f0","#334155"]};var c=localStorage.getItem("accent-color");if(!colors[c])c="blue";var v=colors[c];document.documentElement.setAttribute("data-color",c);document.documentElement.style.setProperty("--accent",v[0]);document.documentElement.style.setProperty("--accent-hover",v[1]);document.documentElement.style.setProperty("--accent-soft",v[2]);document.documentElement.style.setProperty("--accent-soft-fg",v[3])}catch(e){document.documentElement.setAttribute("data-theme","dark");document.documentElement.setAttribute("data-color","blue")}})();`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-color="blue"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
