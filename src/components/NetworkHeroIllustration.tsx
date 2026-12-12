import { motion } from 'motion/react';
import { ShieldCheck, Award, GraduationCap, Terminal } from 'lucide-react';

const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

export function NetworkHeroIllustration() {
  return (
    <motion.aside
      aria-label="Network engineering profile overview"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.1, ease: EASE_CURVE }}
      whileHover={{ y: -4 }}
      className="relative mx-auto w-full max-w-[480px] overflow-hidden rounded-2xl border border-[#1B3A63] bg-[#0B1F3A] text-white shadow-xl shadow-[#0B1F3A]/15"
    >
      {/* Top Architectural Network Topology Canvas (Stripe / Cloudflare UI/UX Style) */}
      <div className="relative h-44 w-full overflow-hidden border-b border-slate-700/70 bg-gradient-to-br from-[#0B1F3A] via-[#0F2B4F] to-[#091930] px-6 pt-5">
        {/* Precision Coordinate Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #38BDF8 1px, transparent 1px), linear-gradient(to bottom, #38BDF8 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        {/* Minimalist Animated Fiber-Route Topology */}
        <svg
          aria-hidden="true"
          viewBox="0 0 440 160"
          fill="none"
          className="relative z-10 h-full w-full"
        >
          {/* Subtle Concentric Radar Arcs */}
          <circle cx="220" cy="84" r="64" stroke="#38BDF8" strokeOpacity="0.14" strokeWidth="1" />
          <circle cx="220" cy="84" r="96" stroke="#38BDF8" strokeOpacity="0.08" strokeWidth="1" strokeDasharray="4 6" />

          {/* Clean Curved Routing Paths */}
          <path
            d="M44 118 C110 118, 130 52, 220 84 C310 116, 330 46, 396 46"
            stroke="#38BDF8"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />
          <path
            d="M44 48 C120 48, 145 104, 220 84 C295 64, 325 118, 396 118"
            stroke="#22D3EE"
            strokeOpacity="0.24"
            strokeWidth="1.5"
          />
          <line x1="220" y1="22" x2="220" y2="144" stroke="#94A3B8" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="3 5" />

          {/* Active Animated Signal Flow */}
          <motion.path
            d="M44 118 C110 118, 130 52, 220 84 C310 116, 330 46, 396 46"
            stroke="#22D3EE"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="10 42"
            animate={{ strokeDashoffset: [0, -104] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
          />
          <motion.path
            d="M396 118 C325 118, 295 64, 220 84 C145 104, 120 48, 44 48"
            stroke="#38BDF8"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeDasharray="8 46"
            animate={{ strokeDashoffset: [0, -108] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'linear' }}
          />

          {/* Endpoint Nodes */}
          <circle cx="44" cy="48" r="4.5" fill="#0B1F3A" stroke="#38BDF8" strokeWidth="1.75" />
          <circle cx="44" cy="118" r="4.5" fill="#0B1F3A" stroke="#22D3EE" strokeWidth="1.75" />
          <circle cx="396" cy="46" r="4.5" fill="#0B1F3A" stroke="#22D3EE" strokeWidth="1.75" />
          <circle cx="396" cy="118" r="4.5" fill="#0B1F3A" stroke="#38BDF8" strokeWidth="1.75" />
          <circle cx="220" cy="22" r="3.5" fill="#94A3B8" fillOpacity="0.6" />
          <circle cx="220" cy="144" r="3.5" fill="#94A3B8" fillOpacity="0.6" />

          {/* Central Core Switch / Security Hub */}
          <motion.circle
            cx="220"
            cy="84"
            r="24"
            fill="#22D3EE"
            fillOpacity="0.1"
            animate={{ scale: [1, 1.18, 1], opacity: [0.65, 0.2, 0.65] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '220px 84px' }}
          />
          <circle cx="220" cy="84" r="16" fill="#0B1F3A" stroke="#22D3EE" strokeWidth="2" />
          <path
            d="M220 75L227 78.2V83.4C227 87.8 224 91.6 220 93C216 91.6 213 87.8 213 83.4V78.2L220 75Z"
            fill="#22D3EE"
            fillOpacity="0.2"
            stroke="#67E8F9"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Bottom Precision Typography Spec List (Clean Hairline Dividers, Zero Nested Boxes) */}
      <div className="divide-y divide-slate-700/60 px-6 py-2">
        <div className="flex items-start gap-3.5 py-4">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-[11px] font-medium tracking-wide text-slate-400">
              Primary Networking Certification
            </p>
            <p className="mt-0.5 text-sm font-semibold text-white">
              Cisco Certified Network Associate (CCNA)
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3.5 py-4">
          <Award className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-[11px] font-medium tracking-wide text-slate-400">
              Security Certification
            </p>
            <p className="mt-0.5 text-sm font-semibold text-white">
              Certified Red Team Operations Management (CRTOM)
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3.5 py-4">
          <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-[11px] font-medium tracking-wide text-slate-400">
              Education
            </p>
            <p className="mt-0.5 text-sm font-medium text-slate-100">
              B.Tech in Information Technology · KNCET (2026)
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3.5 py-4">
          <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-[11px] font-medium tracking-wide text-slate-400">
              Core Engineering Stack
            </p>
            <p className="mt-0.5 font-mono text-xs leading-relaxed text-cyan-200">
              TCP/IP · OSPF · VLANs · Wireshark · Nmap · Terraform
            </p>
          </div>
        </div>
      </div>
    </motion.aside>
  );
}
