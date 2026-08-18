'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function PeripheralsRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/computer-accessories');
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center p-8">
        <div className="animate-spin text-4xl mb-4">🎮</div>
        <p className="text-sm font-bold text-gray-600">Redirecting to Computer Accessories...</p>
      </div>
    </div>
  );
}
