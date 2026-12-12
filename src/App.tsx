/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { BackToTopButton } from './components/BackToTopButton';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PageAmbientEffects } from './components/PageAmbientEffects';
import { ResumeSections } from './components/ResumeSections';
import { RESUME_DATA } from './data/resumeData';

export default function App() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const email = RESUME_DATA.contact.email;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = email;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopiedEmail(true);
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = window.setTimeout(() => {
        setCopiedEmail(false);
      }, 2200);
    } catch {
      window.location.href = RESUME_DATA.contact.emailHref;
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-transparent text-slate-800">
        <PageAmbientEffects />
        <a
          href="#summary"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#0B1F3A] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to resume content
        </a>

        <Navbar />

        <HeroSection
          copiedEmail={copiedEmail}
          onCopyEmail={handleCopyEmail}
        />

        <ResumeSections
          copiedEmail={copiedEmail}
          onCopyEmail={handleCopyEmail}
        />

        <BackToTopButton />
      </div>
    </MotionConfig>
  );
}
