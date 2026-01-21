'use client';

import { SavedContentProvider } from '@/context';
import type { ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  return <SavedContentProvider>{children}</SavedContentProvider>;
}
