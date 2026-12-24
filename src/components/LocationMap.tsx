import { useState } from 'react';
import { Car, Check, Copy, MapPin, Navigation } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { trackConversionEvent } from '../utils/analytics';

interface LocationMapProps {
  compact?: boolean;
}

export function LocationMap({ compact = false }: LocationMapProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.fullAddressText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid items-start gap-8 lg:grid-cols-12">
      <div className={`${compact ? 'lg:col-span-5' : 'lg:col-span-5'} space-y-5`}>
        <div className="space-y-1 text-base text-[#073D25]/90">
          {siteConfig.addressLines.map((line, index) => (
            <p key={line} className={index === 0 ? 'font-semibold text-[#073D25]' : ''}>
              {line}
            </p>
          ))}
        </div>

        <div className="space-y-3 rounded-md border border-[#073D25]/12 bg-white p-4 text-xs leading-relaxed text-[#073D25]/85">
          <div className="flex items-start gap-2.5">
            <Navigation className="h-4 w-4 text-[#72A83B] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#073D25]">Nearest Landmark &amp; Access</p>
              <p>{siteConfig.map.nearestLandmark}</p>
              <p className="mt-1 text-[#073D25]/75">{siteConfig.map.roadAccessNote}</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5 border-t border-[#073D25]/10 pt-3">
            <Car className="h-4 w-4 text-[#72A83B] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#073D25]">Parking</p>
              <p>{siteConfig.map.parkingInfo}</p>
            </div>
          </div>
        </div>

        {!siteConfig.map.isExactLocationConfirmed && import.meta.env.DEV && (
          <p className="rounded-sm border border-[#D9AD32]/50 bg-[#D9AD32]/15 px-3 py-2 text-[11px] text-[#073D25]">
            Dev Launch Note: Confirm exact Google Maps Place ID and coordinates in{' '}
            <code>src/data/siteConfig.ts</code>.
          </p>
        )}

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={siteConfig.map.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversionEvent('directions_clicked', { source: 'location_map' })}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#073D25] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F7F2E5] transition-colors hover:bg-[#0B5134]"
          >
            <MapPin className="h-4 w-4 text-[#D9AD32]" aria-hidden="true" />
            Get Directions
          </a>
          <button
            type="button"
            onClick={handleCopyAddress}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#073D25]/30 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#073D25] transition-colors hover:border-[#073D25] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#72A83B]" aria-hidden="true" />
                Address Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-[#0B5134]" aria-hidden="true" />
                Copy Address
              </>
            )}
          </button>
        </div>
        <span className="sr-only" aria-live="polite">
          {copied ? 'Property address copied to clipboard.' : ''}
        </span>
      </div>

      <div className={`${compact ? 'lg:col-span-7' : 'lg:col-span-7'}`}>
        <div className="overflow-hidden rounded-md border border-[#073D25]/15 bg-white shadow-sm">
          <iframe
            title="Fortune Nest Vythiri Location Map"
            src={siteConfig.map.embedUrl}
            className="h-72 w-full sm:h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
