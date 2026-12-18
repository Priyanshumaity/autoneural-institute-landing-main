import { Suspense } from 'react';
import { CheckoutClient } from '@/components/CheckoutClient';
import { getInitialBootstrapData } from '@/lib/serverBootstrap';

export const dynamic = 'force-dynamic';

export default async function CheckoutPage() {
  const bootstrap = await getInitialBootstrapData();
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center text-sm font-bold text-[#4B5563]">
          Loading secure checkout...
        </div>
      }
    >
      <CheckoutClient initialConfig={bootstrap.webinarConfig} />
    </Suspense>
  );
}
