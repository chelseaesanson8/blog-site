import "@/app/globals.css";
import { Archivo, JetBrains_Mono } from 'next/font/google'
import { Analytics } from "@vercel/analytics/next"
import ClarityInit from "@/components/ClarityInit";

const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo'
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono'
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body>
        {children}
        <Analytics />
        <ClarityInit />
      </body>
    </html>
  );
}