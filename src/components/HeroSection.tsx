import { motion } from 'motion/react';
import { Check, Copy, Download, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { NetworkHeroIllustration } from './NetworkHeroIllustration';

interface HeroSectionProps {
  copiedEmail: boolean;
  onCopyEmail: () => void;
}

const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

export function HeroSection({ copiedEmail, onCopyEmail }: HeroSectionProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-name"
      className="relative overflow-hidden border-b border-slate-200/80 bg-transparent text-slate-900"
    >
      <div className="mx-auto max-w-6xl px-4 py-9 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Clean Typographic Intro, Bio, Circular Social Links & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_CURVE }}
            className="min-w-0 lg:col-span-7"
          >
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-cyan-700">
              {RESUME_DATA.headline}
            </p>

            <h1
              id="hero-name"
              className="mt-3 font-display text-[2rem] leading-[1.12] font-bold tracking-tight text-[#0B1F3A] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Hi, I&apos;m {RESUME_DATA.fullName.toUpperCase()}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              B.Tech Information Technology graduate (KNCET, 2026) and Cisco Certified Network
              Associate (CCNA) with hands-on skills in TCP/IP troubleshooting, routing and
              switching, NOC monitoring, and security-focused incident response.
            </p>

            {/* Circular Quick-Link Icons */}
            <div className="mt-6 flex flex-wrap items-center gap-3" aria-label="Profile quick links">
              <a
                href={RESUME_DATA.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title={RESUME_DATA.contact.githubDisplay}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B1F3A] text-white transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#13325C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
              >
                <Github className="h-5 w-5" aria-hidden="true" />
              </a>

              <a
                href={RESUME_DATA.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title={RESUME_DATA.contact.linkedinDisplay}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0891B2] text-white transition-transform duration-150 hover:-translate-y-0.5 hover:bg-cyan-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
              >
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </a>

              <a
                href={RESUME_DATA.contact.emailHref}
                aria-label="Send email"
                title={RESUME_DATA.contact.email}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0F294A] text-white transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#163B6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
              >
                <Mail className="h-5 w-5" aria-hidden="true" />
              </a>

              <a
                href={RESUME_DATA.contact.phoneHref}
                aria-label="Call phone number"
                title={RESUME_DATA.contact.phone}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-slate-50 text-[#0B1F3A] transition-transform duration-150 hover:-translate-y-0.5 hover:border-cyan-700 hover:text-cyan-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>

            {/* Primary CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={RESUME_DATA.contact.resumePdfUrl}
                download={RESUME_DATA.contact.resumeDownloadFilename}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-6 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#13325C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
              >
                <Download className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-200 bg-white/90 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors duration-150 hover:border-cyan-700/50 hover:text-[#0B1F3A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-cyan-700" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-cyan-700" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Right Column: Theme-Matched Animated Network & Security Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_CURVE }}
            className="lg:col-span-5"
          >
            <NetworkHeroIllustration />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
