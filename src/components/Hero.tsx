import { useState } from 'react';
import { ArrowRight, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative border-b border-slate-800/70 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="mb-5 flex items-center gap-2.5 font-mono text-xs font-medium tracking-wide text-emerald-400 sm:text-sm">
              <span className="h-px w-6 bg-emerald-400/80" aria-hidden="true" />
              <span>{PERSONAL_INFO.badge}</span>
            </div>

            <h1 className="max-w-2xl text-balance text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
              {PERSONAL_INFO.headline}
            </h1>

            <p className="mt-4 max-w-2xl text-lg font-medium leading-relaxed text-cyan-300/95 sm:text-xl">
              {PERSONAL_INFO.subHeadline}
            </p>

            <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-slate-300">
              {PERSONAL_INFO.bio}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap shrink-0 rounded-lg border border-slate-700 bg-slate-900/60 px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-cyan-500/60 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                Get in Touch
              </a>
            </div>

            {/* Social Icon Links */}
            <div className="mt-8 flex items-center gap-3 border-t border-slate-800/70 pt-6">
              <span className="mr-2 font-mono text-xs text-slate-400">Connect</span>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/60 text-slate-300 transition-colors duration-150 hover:border-cyan-500/50 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/60 text-slate-300 transition-colors duration-150 hover:border-cyan-500/50 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Send Email"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/60 text-slate-300 transition-colors duration-150 hover:border-cyan-500/50 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Engineering Visual */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/60">
              {!imgError ? (
                <img
                  src={PERSONAL_INFO.heroImage}
                  alt={PERSONAL_INFO.heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-900 via-[#0B0F19] to-slate-900 p-8 text-center">
                  <Terminal className="h-10 w-10 text-cyan-400" />
                  <p className="font-mono text-sm text-slate-300">
                    AI &amp; ML · Full-Stack · IoT Prototyping
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F19]/80 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 font-mono text-xs text-slate-300">
                <span>Bengaluru, Karnataka</span>
                <span className="text-cyan-300">B.Tech AI &amp; ML</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
