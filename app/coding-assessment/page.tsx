'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function CodingAssessmentPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to the proper coding assessment flow (Easy → Medium → Hard)
    router.push('/coding-assessment/easy');
  }, [router]);

  return (
    <div className="min-h-screen bg-subtle flex items-center justify-center">
      <div className="text-text-primary">Redirecting to coding assessment...</div>
    </div>
  );
}
