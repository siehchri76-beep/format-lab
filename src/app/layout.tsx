import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "FormatLab · SHPG",
  description: "Synthetisches Audience-Sparring für Formatideen der Studio Hamburg Production Group",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Bewusst per <link> statt next/font: degradiert offline sauber auf Systemschrift */}
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <header className="site-header">
          <div className="container">
            <Link href="/" className="wordmark">
              Format<span className="rot">Lab</span>.
              <small>Studio Hamburg Production Group · Synthetisches Audience-Sparring</small>
            </Link>
            <nav className="nav">
              <Link href="/">Formate</Link>
              <Link href="/personas">Personas</Link>
            </nav>
          </div>
        </header>
        <main>
          <div className="container">{children}</div>
        </main>
        <footer className="site-footer">
          <div className="container">
            <strong>Transparenzhinweis:</strong> FormatLab simuliert Publikumsreaktionen mit einem
            KI-Sprachmodell – ohne empirische Datengrundlage. Ergebnisse sind strukturiertes Sparring
            für die Formatentwicklung, keine Marktforschung und keine Quotenprognose.
          </div>
        </footer>
      </body>
    </html>
  );
}
