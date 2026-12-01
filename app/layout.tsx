import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://kseniajarikova.github.io/ssp2026-course-selector/'),
  title: 'Куда дальше? — подбор курса #SEKTA',
  description: 'Короткий алгоритм, который поможет выбрать следующий курс #SEKTA.',
  openGraph: {
    title: 'Куда дальше? — подбор курса #SEKTA',
    description: 'Ответьте на несколько вопросов и найдите подходящий следующий курс.',
    images: ['/og.png'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Куда дальше? — подбор курса #SEKTA',
    description: 'Ответьте на несколько вопросов и найдите подходящий следующий курс.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
