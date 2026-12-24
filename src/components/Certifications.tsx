import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { CREDENTIALS, Credential } from '../data/portfolioData';

const BadgeAsset: React.FC<{ credential: Credential }> = ({ credential }) => {
  const [src, setSrc] = useState(credential.badgeImageUrl);
  const [failedAll, setFailedAll] = useState(false);

  const handleError = () => {
    if (src === credential.badgeImageUrl && credential.badgeImageFallbackUrl) {
      setSrc(credential.badgeImageFallbackUrl);
    } else {
      setFailedAll(true);
    }
  };

  if (failedAll) {
    return (
      <div
        className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-[#0B0D11] border border-white/[0.14] flex flex-col items-center justify-center text-center p-2 shrink-0"
        role="img"
        aria-label={credential.badgeAlt}
      >
        <ShieldCheck className="w-7 h-7 text-[#E5A93B] mb-1" aria-hidden="true" />
        <span className="font-mono text-[11px] font-medium text-[#F3F5F8] leading-tight">
          {credential.examCode}
        </span>
        <span className="text-[10px] text-[#8893A5] leading-tight">
          {credential.issuer}
        </span>
      </div>
    );
  }

  return (
    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-[#0B0D11]/70 border border-white/[0.1] p-1.5 flex items-center justify-center shrink-0">
      <img
        id={`cert-badge-img-${credential.id}`}
        src={src}
        alt={credential.badgeAlt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={handleError}
        className="w-full h-full object-contain"
      />
    </div>
  );
};

export const Certifications: React.FC = () => {
  return (
    <section
      id="certifications"
      aria-label="Certifications"
      className="py-20 md:py-28 bg-[#0B0D11] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-10 md:mb-12">
          <p className="font-mono text-xs text-[#E5A93B] tracking-wide">
            Credentials
          </p>
          <h2
            id="certifications-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-[#F3F5F8] tracking-[-0.02em] leading-[1.14]"
          >
            Certifications
          </h2>
          <p className="text-base text-[#9AA4B4] leading-relaxed">
            Cloud certification record and public verification link.
          </p>
        </div>

        <div className="space-y-6">
          {CREDENTIALS.map((cred) => (
            <motion.article
              key={cred.id}
              id={`certification-card-${cred.id}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-xl bg-[#141821] border border-white/[0.08] hover:border-white/[0.16] transition-colors p-6 sm:p-8 lg:p-10"
            >
              {/* Top Row: Left text info, Top-Right authentic Microsoft AZ-900 badge */}
              <div className="flex flex-col-reverse sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-white/[0.08]">
                <div className="space-y-2.5 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#8893A5]">
                    <span className="text-[#E5A93B]">{cred.issuer}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#B4BCC8]">{cred.examCode}</span>
                    <span aria-hidden="true">·</span>
                    <span>{cred.domain}</span>
                  </div>

                  <h3
                    id={`cert-title-${cred.id}`}
                    className="font-display text-2xl sm:text-3xl font-bold text-[#F3F5F8] tracking-tight leading-tight"
                  >
                    {cred.title}
                  </h3>
                </div>

                {/* Official Microsoft Azure AZ-900 Badge positioned in top-right corner */}
                <div
                  id={`cert-badge-container-${cred.id}`}
                  className="self-end sm:self-start shrink-0"
                >
                  <BadgeAsset credential={cred} />
                </div>
              </div>

              {/* Bottom Row: Description & Verification Action */}
              <div className="pt-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <p
                  id={`cert-description-${cred.id}`}
                  className="text-sm sm:text-[15px] text-[#B4BCC8] leading-relaxed max-w-2xl"
                >
                  {cred.description}
                </p>

                <div className="shrink-0">
                  <a
                    id={`cert-verify-cta-${cred.id}`}
                    href={cred.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Verify ${cred.title} on Credly`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#E5A93B] hover:bg-[#F0BA52] text-[#0B0D11] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Verify Credential</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
