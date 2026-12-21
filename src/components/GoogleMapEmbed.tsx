import { useEffect, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { CONTACT_INFO, buildGoogleMapsDirectionsUrl, type Language } from '../i18n/translations';

interface GoogleMapEmbedProps {
  lang: Language;
  mapTitle: string;
  getDirectionsLabel: string;
  fallbackNote: string;
  heightClass?: string;
  quotaExceeded?: boolean;
}

const CLINIC_COORDS = {
  lat: CONTACT_INFO.coordinates.lat,
  lng: CONTACT_INFO.coordinates.lng,
};

function InteractiveClinicMap({
  lang,
  displayAddress,
  getDirectionsLabel,
  directionsUrl,
  onAuthOrLoadError,
}: {
  lang: Language;
  displayAddress: string;
  getDirectionsLabel: string;
  directionsUrl: string;
  onAuthOrLoadError: () => void;
}) {
  const status = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  useEffect(() => {
    if (status === APILoadingStatus.AUTH_FAILURE || status === APILoadingStatus.FAILED) {
      onAuthOrLoadError();
    }
  }, [status, onAuthOrLoadError]);

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={CLINIC_COORDS}
      defaultZoom={16}
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100%', height: '100%' }}
    >
      <AdvancedMarker
        ref={markerRef}
        position={CLINIC_COORDS}
        title={CONTACT_INFO.clinicName}
        onClick={() => setInfoOpen(true)}
      >
        <Pin background="#0284C7" borderColor="#0369A1" glyphColor="#FFFFFF" />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 space-y-1.5 text-left">
            <p className="font-display text-sm font-bold text-slate-900">
              {CONTACT_INFO.clinicName}
            </p>
            <p className="text-xs text-slate-600 leading-snug">{displayAddress}</p>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7] hover:underline pt-0.5"
            >
              <span>{getDirectionsLabel}</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export function GoogleMapEmbed({
  lang,
  mapTitle,
  getDirectionsLabel,
  heightClass = 'h-[320px] sm:h-[380px]',
  quotaExceeded = false,
}: GoogleMapEmbedProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const [sdkFailed, setSdkFailed] = useState(false);

  const directionsUrl = buildGoogleMapsDirectionsUrl();
  const displayAddress = lang === 'id' ? CONTACT_INFO.addressId : CONTACT_INFO.address;

  const publicEmbedUrl = `https://maps.google.com/maps?q=${CONTACT_INFO.coordinates.lat},${CONTACT_INFO.coordinates.lng}+(${encodeURIComponent(
    CONTACT_INFO.clinicName
  )})&hl=${lang}&z=16&output=embed`;

  const useInteractiveSdk = Boolean(apiKey) && !quotaExceeded && !sdkFailed;

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-xs">
      <div className={`relative w-full min-h-[260px] ${heightClass} bg-slate-100`}>
        {useInteractiveSdk && apiKey ? (
          <APIProvider
            apiKey={apiKey}
            libraries={['marker']}
            language={lang}
            region="ID"
          >
            <InteractiveClinicMap
              lang={lang}
              displayAddress={displayAddress}
              getDirectionsLabel={getDirectionsLabel}
              directionsUrl={directionsUrl}
              onAuthOrLoadError={() => setSdkFailed(true)}
            />
          </APIProvider>
        ) : (
          <iframe
            title={mapTitle}
            src={publicEmbedUrl}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        )}
      </div>

      <div className="p-4 sm:px-5 sm:py-4 bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5">
        <div className="flex items-start gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-sky-50 text-[#0284C7] flex items-center justify-center shrink-0 mt-0.5">
            <MapPin className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-slate-950">
              {CONTACT_INFO.clinicName}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {displayAddress}
            </p>
          </div>
        </div>

        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0284C7] text-white text-sm font-semibold hover:bg-[#0369A1] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0284C7]"
        >
          <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{getDirectionsLabel}</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
