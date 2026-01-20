'use client';

import { Header } from './Header';
import { Sidebar } from './Sidebar';

interface PageLayoutProps {
  children: React.ReactNode;
}

export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      <Header />
      <Sidebar />
      <main className="pl-20 pt-16">
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
