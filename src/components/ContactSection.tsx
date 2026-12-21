import { Mail } from 'lucide-react';
import {
  CONTACT_INFO,
  buildWhatsAppUrl,
  type Language,
  type TranslationContent,
} from '../i18n/translations';
import { WhatsAppIcon } from './WhatsAppIcon';
import { GoogleMapEmbed } from './GoogleMapEmbed';

interface ContactSectionProps {
  lang: Language;
  t: TranslationContent;
  quotaExceeded: boolean;
}

export function ContactSection({ lang, t, quotaExceeded }: ContactSectionProps) {
  const combinedWhatsAppUrl = buildWhatsAppUrl(t.contactSection.whatsappCombinedMessage);

  return (
    <section
      id="contact"
      className="py-14 sm:py-18 bg-white border-t border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-sm font-semibold text-[#0284C7] mb-1.5">
            {t.contactSection.eyebrow}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 text-balance">
            {t.contactSection.heading}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            {t.contactSection.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Division Contact Cards */}
          <div className="lg:col-span-5 space-y-5">
            {/* Seafood Services */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3">
              <h3 className="font-display text-base font-bold text-slate-950">
                {t.contactSection.seafoodTitle}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.contactSection.seafoodDesc}
              </p>
              <a
                href={`mailto:${CONTACT_INFO.emailSeafood}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-[#0284C7] transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.emailSeafood}</span>
              </a>
            </div>

            {/* Pediatric Dental Care & Miswak Toothbrush */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3.5">
              <h3 className="font-display text-base font-bold text-slate-950">
                {t.contactSection.dentalMiswakTitle}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.contactSection.dentalMiswakDesc}
              </p>
              <div className="flex flex-col gap-2.5 pt-0.5">
                <a
                  href={combinedWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-[#16A34A] text-white text-sm font-semibold hover:bg-[#15803D] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#16A34A]"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>{t.contactSection.whatsappButtonLabel}</span>
                </a>
                <a
                  href={`mailto:${CONTACT_INFO.emailMiswak}`}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#0284C7] shrink-0" aria-hidden="true" />
                  <span>
                    {t.contactSection.miswakEmailLabel} {CONTACT_INFO.emailMiswak}
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Responsive Google Maps Embed + Get Directions */}
          <div className="lg:col-span-7 space-y-3">
            <h3 className="font-display text-base font-bold text-slate-950">
              {t.contactSection.addressTitle}
            </h3>
            <GoogleMapEmbed
              lang={lang}
              mapTitle={t.contactSection.mapTitle}
              getDirectionsLabel={t.contactSection.getDirections}
              fallbackNote={t.contactSection.mapFallbackNote}
              heightClass="h-[300px] sm:h-[360px]"
              quotaExceeded={quotaExceeded}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
