export const dynamic = 'force-dynamic';

import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { db } from '@/lib/supabase/client';
import ProductsListClient from '@/components/products/products-list-client';
import { Category } from '@/types';

export default async function HerbalProductsPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (locale !== 'en' && locale !== 'ur') {
    notFound();
  }

  setRequestLocale(locale);

  const allProducts = await db.products.list();
  const allCategories = await db.categories.list();

  const herbalCategories = allCategories.filter((cat: Category) => cat.type === 'herbal');

  return (
    <div className="py-12 bg-secondary-bg min-h-screen">
      <div className="container mx-auto px-4 md:px-8">
        {/* Page Header */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs uppercase font-extrabold tracking-widest text-gold-dark px-3 py-1 bg-gold-lighter/40 rounded-full border border-gold-light/20">
            {locale === 'ur' ? 'قدرتی تندرستی' : 'Natural Healing'}
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-black text-emerald-dark mt-4 mb-3 tracking-wide">
            {locale === 'ur' ? 'ہربل مصنوعات' : 'Herbal Wellness'}
          </h1>
          <div className="w-16 h-1 bg-gold-medium mx-auto" />
          <p className="text-text-secondary text-sm md:text-base font-light mt-4">
            {locale === 'ur'
              ? 'خالص کشمیری بیری کا شہد، کولڈ پریسڈ کلونجی کا تیل، اور دیگر روایتی جڑی بوٹیوں کی مصنوعات۔'
              : 'Premium organic honey, cold-pressed black seed oils, and traditional wellness items.'}
          </p>
        </div>

        {/* Live Filterable Product List */}
        <ProductsListClient
          initialProducts={allProducts}
          initialCategories={herbalCategories}
          type="herbal"
          locale={locale}
        />
      </div>
    </div>
  );
}
