// src/app/[locale]/layout.tsx
import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import '../globals.css';
import { Toaster } from "@/components/ui/toaster";
import { I18nProviderClient } from '@/locales/client';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'CTF Writeup Builder - Local Edition',
  description: 'CTF Writeup Builder - Create, manage, and export CTF reports locally with a hacker aesthetic.',
};

export default async function RootLayout({
  children,
  params
}: Readonly<{
  children: ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  return (
    <I18nProviderClient locale={locale} key={locale}>
      <html lang={locale}>
        <head />
        <body className={`${GeistSans.variable} ${GeistMono.variable} font-mono antialiased`}>
          {children}
          <Toaster />
        </body>
      </html>
    </I18nProviderClient>
  );
}

export async function generateStaticParams() {
  return [{ locale: 'de' }, { locale: 'en' }];
}
