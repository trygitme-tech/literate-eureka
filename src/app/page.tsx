import { redirect } from 'next/navigation';

// Redirect to German as default locale
export default function RootPage() {
  redirect('/de');
}
