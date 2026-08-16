import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { db } from '@/lib/supabase/client';
import UmrahPackagesListClient from '@/components/packages/umrah-packages-list-client';

export const dynamic = 'force-dynamic';

export default async function UmrahPackagesPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (locale !== 'en' && locale !== 'ur') {
    notFound();
  }

  setRequestLocale(locale);

  const packages = await db.packages.list();

  return (
    <div className="py-12 bg-secondary-bg min-h-screen">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs uppercase font-extrabold tracking-widest text-gold-dark px-3 py-1 bg-gold-lighter/40 rounded-full border border-gold-light/20">
            {locale === 'ur' ? 'حرمین کا سفر' : 'Sacred Pilgrimage'}
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-black text-emerald-dark mt-4 mb-3 tracking-wide">
            {locale === 'ur' ? 'عمرہ پیکجز' : 'Umrah Packages'}
          </h1>
          <div className="w-16 h-1 bg-gold-medium mx-auto" />
          <p className="text-text-secondary text-sm md:text-base font-light mt-4">
            {locale === 'ur'
              ? 'کعبہ اور مسجدِ نبوی کی زیارت کے لیے خالص بھروسے اور پریمیم سہولیات کے ساتھ تیار کردہ عمرہ پیکجز۔'
              : 'Choose from our luxury 5-star, executive family, and budget-friendly economy packages tailored for you.'}
          </p>
        </div>

        {/* Packages Grid Client Component */}
        <UmrahPackagesListClient initialPackages={packages} locale={locale} />

      </div>
    </div>
  );
}
