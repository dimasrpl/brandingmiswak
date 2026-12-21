import { ArrowRight, Mail } from 'lucide-react';
import {
  CONTACT_INFO,
  buildWhatsAppUrl,
  type DivisionKey,
  type Language,
  type TranslationContent,
} from '../i18n/translations';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';
import { GoogleMapEmbed } from './GoogleMapEmbed';

interface DivisionDetailViewProps {
  divisionKey: DivisionKey;
  lang: Language;
  t: TranslationContent;
  quotaExceeded: boolean;
  onSelectDivision: (key: DivisionKey) => void;
}

export function DivisionDetailView({
  divisionKey,
  lang,
  t,
  quotaExceeded,
  onSelectDivision,
}: DivisionDetailViewProps) {
  const division = t.divisions[divisionKey];
  const allKeys: DivisionKey[] = ['seafood', 'dental', 'miswak'];
  const waDisplay = division.whatsAppDisplay ?? CONTACT_INFO.whatsappDisplay;
  const waIntl = division.whatsAppInternational ?? CONTACT_INFO.whatsappInternational;
  const whatsAppUrl = division.whatsAppMessage
    ? buildWhatsAppUrl(division.whatsAppMessage, waIntl)
    : buildWhatsAppUrl(t.contactSection.whatsappCombinedMessage, waIntl);

  return (
    <main className="bg-white pb-24">
      {/* Top Centered Header matching original subpage layout */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-10 text-center">

        {/* Clean Division Emblem on White Header matching reference subpages */}
        <div className="w-32 h-32 sm:w-36 sm:h-36 mx-auto flex items-center justify-center mb-5">
          <SafeImage
            src={division.logoImage}
            alt={division.logoAlt}
            fallbackLabel={division.cardTitle}
            loading="eager"
            className="w-full h-full object-contain object-center"
          />
        </div>

        <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 text-balance flex items-center justify-center">
          {division.titleImage ? (
            <SafeImage
              src={division.titleImage}
              alt={division.cardTitle}
              fallbackLabel={division.cardTitle}
              loading="eager"
              className="h-10 sm:h-12 w-auto max-w-full object-contain object-center"
            />
          ) : (
            division.cardTitle
          )}
        </h1>
        {division.originalHeading && (
          <p className="mt-2 text-base sm:text-lg font-medium text-slate-600">
            {division.originalHeading}
          </p>
        )}
      </section>

      {/* Original 3-Column Service Content Layout with Card Images */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 border-t border-slate-100">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {division.columns.map((col, idx) => (
            <article
              key={col.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 text-center flex flex-col items-center shadow-xs hover:shadow-sm transition-shadow"
            >
              <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 mb-5">
                <SafeImage
                  src={col.image}
                  alt={col.imageAlt}
                  fallbackLabel={col.title}
                  loading="eager"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <span className="text-xs font-semibold text-[#0284C7] tabular-nums mb-1.5">
                0{idx + 1}.
              </span>
              <h2 className="font-display text-lg sm:text-xl font-bold text-slate-950 mb-2.5">
                {col.title}
              </h2>
              <p className="text-sm sm:text-[0.95rem] text-slate-600 leading-relaxed">
                {col.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Original Bottom Contact Block ("For more details, contact us:" / "Find us at:" / "Contact us:") */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 text-center space-y-5">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-950">
            {division.contactHeading}
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {division.hasWhatsApp && (
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#16A34A] text-white text-sm sm:text-base font-semibold hover:bg-[#15803D] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#16A34A]"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>
                  {division.whatsAppLabel?.endsWith(':')
                    ? `${division.whatsAppLabel} ${waDisplay}`
                    : `${division.whatsAppLabel} · ${waDisplay}`}
                </span>
              </a>
            )}

            {division.email && (
              <a
                href={`mailto:${division.email}`}
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm sm:text-base font-semibold hover:bg-slate-100 transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4 text-[#0284C7] shrink-0" aria-hidden="true" />
                <span>{division.email}</span>
              </a>
            )}
          </div>

          {/* Embedded Google Maps + Get Directions on Pediatric Dental Care & Miswak */}
          {division.hasClinicMap && (
            <div className="pt-4 text-left max-w-4xl mx-auto">
              <GoogleMapEmbed
                lang={lang}
                mapTitle={t.contactSection.mapTitle}
                getDirectionsLabel={t.contactSection.getDirections}
                fallbackNote={t.contactSection.mapFallbackNote}
                heightClass="h-[280px] sm:h-[340px]"
                quotaExceeded={quotaExceeded}
              />
            </div>
          )}
        </div>
      </section>

      {/* Other Divisions Navigation */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <h3 className="font-display text-sm font-semibold text-slate-500 text-center mb-4">
          {t.divisionPage.otherDivisions}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {allKeys
            .filter((k) => k !== divisionKey)
            .map((otherKey) => {
              const other = t.divisions[otherKey];
              return (
                <button
                  key={otherKey}
                  type="button"
                  onClick={() => onSelectDivision(otherKey)}
                  className="flex items-center justify-between gap-4 p-4 rounded-xl border border-slate-200 bg-white hover:border-[#0284C7] hover:bg-slate-50 transition-colors text-left cursor-pointer group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-20 h-14 rounded-lg bg-slate-100 shrink-0 overflow-hidden">
                      <SafeImage
                        src={other.featureImage}
                        alt={other.featureImageAlt}
                        fallbackLabel={other.title}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div className="min-w-0">
                      {other.titleImage ? (
                        <SafeImage
                          src={other.titleImage}
                          alt={other.cardTitle}
                          fallbackLabel={other.cardTitle}
                          className="h-6 w-auto max-w-full object-contain object-left"
                        />
                      ) : (
                        <p className="font-display text-sm sm:text-base font-bold text-slate-900 truncate">
                          {other.cardTitle}
                        </p>
                      )}
                    </div>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-slate-400 group-hover:text-[#0284C7] shrink-0 transition-colors"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
        </div>
      </section>
    </main>
  );
}
