import { redirect } from 'next/navigation';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // If at root, redirect to /de (German default)
  if (typeof window !== 'undefined' && window.location.pathname === '/') {
    redirect('/de');
  }

  return children;
} 