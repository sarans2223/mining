import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AHS Live Digital Twin | Autonomous Haulage System',
  description: 'High-fidelity autonomous mining fleet control and geospatial analytics',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        <div className="scanline"></div>
        {children}
      </body>
    </html>
  );
}
