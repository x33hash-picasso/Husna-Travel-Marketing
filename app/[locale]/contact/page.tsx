import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import ContactClient from '@/components/contact/contact-client';

export default async function ContactPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (locale !== 'en' && locale !== 'ur') {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <div className="py-20 bg-secondary-bg min-h-screen font-sans">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs uppercase font-extrabold tracking-widest text-gold-dark px-3 py-1 bg-gold-lighter/40 rounded-full border border-gold-light/20">
            {locale === 'ur' ? 'رابطہ فارم' : 'Contact Us'}
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-black text-emerald-dark mt-4 mb-3 tracking-wide">
            {locale === 'ur' ? 'ہم سے رابطہ کریں' : 'Get in Touch'}
          </h1>
          <div className="w-16 h-1 bg-gold-medium mx-auto" />
          <p className="text-text-secondary text-sm md:text-base font-light mt-4">
            {locale === 'ur'
              ? 'کسی بھی سوال، بکنگ، یا آرڈر کی معلومات کے لیے درج ذیل معلومات کے ذریعے ہم سے رابطہ کریں۔'
              : 'Have any questions about package customisation or product deliveries? Reach out to us.'}
          </p>
        </div>

        <ContactClient locale={locale} />
      </div>
    </div>
  );
}
