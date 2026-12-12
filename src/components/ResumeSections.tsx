import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Briefcase,
  Check,
  Copy,
  Download,
  FolderGit2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Network,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { RESUME_DATA, type SkillFilterGroup } from '../data/resumeData';

interface ResumeSectionsProps {
  copiedEmail: boolean;
  onCopyEmail: () => void;
}

const EASE_CURVE = [0.16, 1, 0.3, 1] as const;

const SECTION_REVEAL = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.38, ease: EASE_CURVE },
} as const;

export function ResumeSections({ copiedEmail, onCopyEmail }: ResumeSectionsProps) {
  const [activeSkillFilter, setActiveSkillFilter] = useState<SkillFilterGroup>('all');

  const visibleSkillCategories =
    activeSkillFilter === 'all'
      ? RESUME_DATA.skillCategories
      : RESUME_DATA.skillCategories.filter((cat) => cat.group === activeSkillFilter);

  return (
    <main className="mx-auto max-w-6xl space-y-12 px-4 py-10 pb-20 sm:space-y-14 sm:px-6 sm:py-12 sm:pb-24 lg:space-y-16 lg:px-8 lg:py-16">
      {/* Professional Summary */}
      <motion.section
        id="summary"
        aria-labelledby="heading-summary"
        {...SECTION_REVEAL}
      >
        <div className="border-b border-slate-200 pb-3">
          <h2
            id="heading-summary"
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0B1F3A]"
          >
            Professional Summary
          </h2>
        </div>
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/85 p-5 sm:p-7">
          <p className="w-full text-justify text-sm sm:text-base leading-relaxed text-slate-700">
            {RESUME_DATA.summary}
          </p>
        </div>
      </motion.section>

      {/* Technical Skills */}
      <motion.section
        id="skills"
        aria-labelledby="heading-skills"
        {...SECTION_REVEAL}
      >
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="heading-skills"
              className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0B1F3A]"
            >
              Technical Skills
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex max-w-full flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1"
          >
            {RESUME_DATA.skillFilterTabs.map((tab) => {
              const isActive = activeSkillFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveSkillFilter(tab.id)}
                  className={`min-h-[40px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 ${
                    isActive
                      ? 'bg-[#0B1F3A] text-white shadow-sm'
                      : 'text-slate-600 hover:bg-white/70 hover:text-[#0B1F3A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleSkillCategories.map((category, index) => (
            <motion.article
              key={category.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.24), ease: EASE_CURVE }}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white/95 p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-cyan-600/50"
            >
              <div>
                <h3 className="flex items-center gap-2 font-display text-base font-semibold text-[#0B1F3A]">
                  <Network className="h-4 w-4 shrink-0 text-cyan-700" aria-hidden="true" />
                  <span>{category.title}</span>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {category.items.join(', ')}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.section>

      {/* Professional Experience & Internships */}
      <motion.section
        id="experience"
        aria-labelledby="heading-experience"
        {...SECTION_REVEAL}
      >
        <div className="border-b border-slate-200 pb-3">
          <h2
            id="heading-experience"
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0B1F3A]"
          >
            Professional Experience &amp; Internships
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {RESUME_DATA.internships.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-slate-200 bg-white/95 p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-cyan-600/50"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#0B1F3A]">
                    {item.role}
                  </h3>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-cyan-800">
                    <Briefcase className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.organization}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-normal text-slate-500">{item.mode}</span>
                  </p>
                </div>

                <p className="font-mono text-xs font-medium text-slate-600 tabular-nums whitespace-nowrap shrink-0 sm:pt-1">
                  {item.period}
                </p>
              </div>
            </article>
          ))}
        </div>
      </motion.section>

      {/* Technical Projects */}
      <motion.section
        id="projects"
        aria-labelledby="heading-projects"
        {...SECTION_REVEAL}
      >
        <div className="border-b border-slate-200 pb-3">
          <h2
            id="heading-projects"
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0B1F3A]"
          >
            Technical Projects
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {RESUME_DATA.projects.map((project) => (
            <article
              key={project.id}
              className="rounded-xl border border-slate-200 bg-white/95 p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-cyan-600/50"
            >
              <div className="flex items-start gap-3">
                <FolderGit2
                  className="mt-0.5 h-5 w-5 shrink-0 text-cyan-700"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-cyan-800">
                    {project.designation} <span aria-hidden="true">·</span> {project.domain}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#0B1F3A]">
                    {project.title}
                  </h3>
                </div>
              </div>
            </article>
          ))}
        </div>
      </motion.section>

      {/* Certifications & Training */}
      <motion.section
        id="credentials"
        aria-labelledby="heading-certifications"
        {...SECTION_REVEAL}
      >
        <div className="border-b border-slate-200 pb-3">
          <h2
            id="heading-certifications"
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0B1F3A]"
          >
            Certifications &amp; Training
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {RESUME_DATA.certifications.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white/95 p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-cyan-600/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-medium text-cyan-800">{cert.issuer}</span>
                  <span className="font-mono font-semibold text-slate-500">
                    {cert.shortCode}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-base font-semibold leading-snug text-[#0B1F3A]">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3 text-xs text-slate-600">
                {cert.shortCode === 'CCNA' || cert.shortCode === 'CRTOM' ? (
                  <ShieldCheck className="h-4 w-4 shrink-0 text-cyan-700" aria-hidden="true" />
                ) : (
                  <Award className="h-4 w-4 shrink-0 text-cyan-700" aria-hidden="true" />
                )}
                <span>{cert.kind}</span>
              </div>
            </article>
          ))}
        </div>
      </motion.section>

      {/* Education */}
      <motion.section
        id="education"
        aria-labelledby="heading-education"
        {...SECTION_REVEAL}
      >
        <div className="border-b border-slate-200 pb-3">
          <h2
            id="heading-education"
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0B1F3A]"
          >
            Education
          </h2>
        </div>

        <article className="mt-6 rounded-xl border border-slate-200 bg-white/95 p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-cyan-600/50">
          <div className="flex items-start gap-3.5">
            <GraduationCap
              className="mt-0.5 h-5 w-5 shrink-0 text-cyan-700"
              aria-hidden="true"
            />
            <div className="w-full">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-display text-lg font-semibold text-[#0B1F3A]">
                  {RESUME_DATA.education.degree}
                </h3>
                <span className="font-mono text-xs font-medium text-slate-600 tabular-nums whitespace-nowrap shrink-0">
                  {RESUME_DATA.education.graduationYear} Passed Out
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-cyan-800">
                {RESUME_DATA.education.institution}
              </p>
            </div>
          </div>
        </article>
      </motion.section>

      {/* Contact Information */}
      <motion.section
        id="contact"
        aria-labelledby="heading-contact"
        {...SECTION_REVEAL}
      >
        <div className="border-b border-slate-200 pb-3">
          <h2
            id="heading-contact"
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0B1F3A]"
          >
            Contact Information
          </h2>
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/85 p-5 sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <address className="min-w-0 not-italic lg:col-span-7">
              <p className="font-display text-lg font-semibold text-[#0B1F3A]">
                {RESUME_DATA.fullName}
              </p>
              <p className="mt-1 text-sm text-slate-600">{RESUME_DATA.headline}</p>

              <dl className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium text-slate-500">Email</dt>
                  <dd className="mt-1">
                    <a
                      href={RESUME_DATA.contact.emailHref}
                      className="inline-flex items-center gap-2 font-medium text-[#0B1F3A] transition-colors duration-150 hover:text-cyan-800"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-cyan-700" aria-hidden="true" />
                      <span className="break-all">{RESUME_DATA.contact.email}</span>
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-slate-500">Phone</dt>
                  <dd className="mt-1">
                    <a
                      href={RESUME_DATA.contact.phoneHref}
                      className="inline-flex items-center gap-2 font-mono font-medium text-[#0B1F3A] tabular-nums transition-colors duration-150 hover:text-cyan-800"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-cyan-700" aria-hidden="true" />
                      <span>{RESUME_DATA.contact.phone}</span>
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-slate-500">LinkedIn</dt>
                  <dd className="mt-1">
                    <a
                      href={RESUME_DATA.contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-medium text-[#0B1F3A] transition-colors duration-150 hover:text-cyan-800"
                    >
                      <Linkedin className="h-4 w-4 shrink-0 text-cyan-700" aria-hidden="true" />
                      <span>{RESUME_DATA.contact.linkedinDisplay}</span>
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium text-slate-500">GitHub</dt>
                  <dd className="mt-1">
                    <a
                      href={RESUME_DATA.contact.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-medium text-[#0B1F3A] transition-colors duration-150 hover:text-cyan-800"
                    >
                      <Github className="h-4 w-4 shrink-0 text-cyan-700" aria-hidden="true" />
                      <span>{RESUME_DATA.contact.githubDisplay}</span>
                    </a>
                  </dd>
                </div>
              </dl>
            </address>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col">
              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-[#0B1F3A] transition-colors duration-150 hover:border-cyan-700 hover:bg-slate-50 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-cyan-700" aria-hidden="true" />
                    <span>Email Address Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-cyan-700" aria-hidden="true" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>

              <a
                href={RESUME_DATA.contact.resumePdfUrl}
                download={RESUME_DATA.contact.resumeDownloadFilename}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0B1F3A] px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#13325C] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
              >
                <Download className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>
      </motion.section>
    </main>
  );
}
