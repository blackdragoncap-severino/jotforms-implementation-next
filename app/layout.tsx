import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Jotforms Implementation Next',
  description: 'Digital signature UI and integration'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
