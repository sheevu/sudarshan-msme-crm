import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sudarshan CRM | Hindi MSME CRM',
  description: 'Hindi-first MSME CRM by Sudarshan AI Labs — Customers, Invoices, AI Voice Agent',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  );
}
