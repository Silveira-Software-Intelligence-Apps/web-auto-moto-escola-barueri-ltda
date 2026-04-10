import './globals.css';
import { Inter } from 'next/font/google';
const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Auto Moto Escola Barueri Ltda — Barueri',
  description: 'Atendimento rápido, preço justo e resultado com garantia. A Auto Moto Escola Barueri Ltda em Barueri resolve para você hoje mesmo.',
  keywords: 'Auto Moto Escola Barueri Ltda, auto escola, auto escola Barueri, Barueri, melhor auto escola, auto escola profissional',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Auto Moto Escola Barueri Ltda',
    description: 'Auto Moto Escola Barueri Ltda — auto escola em Barueri. Atendimento rápido, preço justo e resultado com garantia. A Auto Moto Escola Barueri Ltda em Barueri resolve para você hoje mesmo.',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Auto Moto Escola Barueri Ltda',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={inter.className}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
