import { useEffect, useRef, useState } from 'react';
import { Calendar, Clock, Instagram, Facebook, Mail, MapPin, Phone } from 'lucide-react';
import { GUEST_REVIEWS, RESTAURANT_INFO } from '../data/restaurantData';
import { ScrollReveal } from './ScrollReveal';

interface SignatureFooterProps {
  onReserveClick: () => void;
}

export function SignatureFooter({ onReserveClick }: SignatureFooterProps) {
  const signatureRef = useRef<HTMLDivElement>(null);
  const [isSignatureVisible, setIsSignatureVisible] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  useEffect(() => {
    const el = signatureRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsSignatureVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSignatureVisible(entry.isIntersecting);
      },
      {
        threshold: 0.25,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <footer id="infos" className="bg-[#1A050A] text-[#FAF6F0] border-t border-[#D4AF37]/15">
      {/* Guest Proof + Reservation & Practical Info */}
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-24 lg:py-28">
        {/* Authentic Guest Reviews Strip */}
        <div className="pb-16 border-b border-[#D4AF37]/15">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#D4AF37] font-medium">
                La Parole des Convives
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#D4AF37]">
                Plébiscitée par nos Convives
              </h2>
            </div>
            <p className="text-sm text-[#FAF6F0]/80 tabular-nums">
              Note moyenne {RESTAURANT_INFO.rating} · {RESTAURANT_INFO.reviewCount}
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {GUEST_REVIEWS.map((review, i) => (
              <ScrollReveal key={review.author} delay={i * 90}>
                <blockquote className="p-6 bg-[#260810] border border-[#D4AF37]/25 flex flex-col justify-between h-full">
                  <p className="font-serif italic text-base text-[#FAF6F0]/90 leading-relaxed">
                    « {review.quote} »
                  </p>
                  <footer className="mt-5 pt-4 border-t border-[#D4AF37]/15 text-xs text-[#FAF6F0]/70">
                    <span className="font-medium text-[#D4AF37]">{review.author}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{review.context}</span>
                  </footer>
                </blockquote>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Practical Details & Reservation CTA */}
        <div className="pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <ScrollReveal className="lg:col-span-5">
            <p className="text-xs tracking-[0.22em] uppercase text-[#D4AF37] font-medium">
              Votre Table vous Attend
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#D4AF37]">
              Réservation &amp; Informations Pratiques
            </h2>
            <p className="mt-4 text-sm text-[#FAF6F0]/80 leading-relaxed max-w-md">
              Pour un déjeuner d’affaires, un dîner en tête-à-tête ou une côte de bœuf maturée à partager sous nos poutres chaleureuses.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onReserveClick}
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#D4AF37] text-[#1A050A] text-sm font-medium tracking-wide hover:bg-[#E2C258] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Réserver une table</span>
              </button>

              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-4 bg-[#260810] border border-[#D4AF37]/30 text-sm font-medium text-[#FAF6F0] hover:border-[#D4AF37] transition-colors tabular-nums whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                <span>{RESTAURANT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </ScrollReveal>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:pl-8">
            <ScrollReveal delay={80}>
              <div className="p-6 bg-[#260810] border border-[#D4AF37]/25 space-y-3 h-full">
                <div className="flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#D4AF37] font-medium">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Horaires d’Ouverture</span>
                </div>
                <div className="space-y-1.5 text-sm text-[#FAF6F0]/85 tabular-nums">
                  <p>
                    <span className="font-medium text-[#FAF6F0]">Mar – Jeu :</span>{' '}
                    12h00–13h30 / 19h30–22h00
                  </p>
                  <p>
                    <span className="font-medium text-[#FAF6F0]">Ven – Sam :</span>{' '}
                    12h00–13h30 / 19h30–22h30
                  </p>
                </div>
                <p className="text-xs text-[#FAF6F0]/65">
                  {RESTAURANT_INFO.closedDays}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={140}>
              <div className="p-6 bg-[#260810] border border-[#D4AF37]/25 space-y-3 h-full">
                <div className="flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#D4AF37] font-medium">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Adresse &amp; Accès</span>
                </div>
                <p className="text-sm text-[#FAF6F0] font-medium">
                  {RESTAURANT_INFO.address}
                </p>
                <p className="text-sm text-[#FAF6F0]/85">
                  {RESTAURANT_INFO.postalCity}
                </p>
                <a
                  href={`mailto:${RESTAURANT_INFO.email}`}
                  className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] hover:underline"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{RESTAURANT_INFO.email}</span>
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={180} className="sm:col-span-2">
              <div className="pt-4 border-t border-[#D4AF37]/15 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#FAF6F0]/70">
                  Suivre l’actualité de la salle et des vins de la Cave
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={RESTAURANT_INFO.instagramUrl}
                    aria-label="Instagram L'Atelier des Gourmands"
                    className="w-10 h-10 flex items-center justify-center bg-[#260810] border border-[#D4AF37]/30 text-[#FAF6F0]/85 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={RESTAURANT_INFO.facebookUrl}
                    aria-label="Facebook L'Atelier des Gourmands"
                    className="w-10 h-10 flex items-center justify-center bg-[#260810] border border-[#D4AF37]/30 text-[#FAF6F0]/85 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Reversible Progressive Calligraphic Signature Finale */}
      <div
        ref={signatureRef}
        className="bg-[#1A050A] text-[#FAF6F0] border-t border-[#D4AF37]/15 py-20 sm:py-28 px-6 text-center overflow-hidden"
      >
        <div className="max-w-4xl mx-auto">
          <div
            style={{
              opacity: isSignatureVisible ? 1 : 0,
              transform: isSignatureVisible ? 'scaleX(1)' : 'scaleX(0)',
              transition: 'opacity 0.8s ease-out, transform 0.9s ease-out',
            }}
            className="mx-auto h-px w-24 bg-[#D4AF37]/60 origin-center mb-8"
          />

          <p
            style={{
              fontFamily: 'var(--font-script)',
              clipPath: isSignatureVisible ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
              opacity: isSignatureVisible ? 1 : 0,
              transform: isSignatureVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 30px, 0)',
              transition: isSignatureVisible
                ? 'clip-path 2.2s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.8s ease-out, transform 0.8s ease-out'
                : 'clip-path 0.6s ease-out, opacity 0.6s ease-out, transform 0.6s ease-out',
              willChange: 'clip-path, opacity, transform',
            }}
            className="text-5xl sm:text-7xl lg:text-[5.5rem] text-[#D4AF37] leading-tight py-2 select-none"
          >
            L&apos;Atelier des Gourmands
          </p>

          <div
            style={{
              opacity: isSignatureVisible ? 1 : 0,
              transform: isSignatureVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 30px, 0)',
              transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
              transitionDelay: isSignatureVisible ? '450ms' : '0ms',
            }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#FAF6F0]/65"
          >
            <span>24 Rue des Gourmets, 75000 Paris</span>
            <span aria-hidden="true">·</span>
            <span>Bistro &amp; Cave</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{RESTAURANT_INFO.phoneDisplay}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
