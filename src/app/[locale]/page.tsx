// src/app/[locale]/page.tsx
import { WriteUpProvider } from '@/contexts/WriteUpContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { AppLayout } from '@/components/AppLayout';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: _locale } = await params;
  return (
    <ThemeProvider>
      <WriteUpProvider>
        <AppLayout />
      </WriteUpProvider>
    </ThemeProvider>
  );
}
