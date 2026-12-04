import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_INFO } from '../data/portfolioData';

export function AboutEducation() {
  return (
    <section
      id="about"
      className="border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Overview */}
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              About &amp; Education
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-slate-300">
              {EDUCATION_INFO.overview}
            </p>
          </div>

          {/* Education Card */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-6 backdrop-blur-md sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs font-medium text-cyan-300">
                    Academic Foundation
                  </span>
                </div>
                <span className="font-mono text-xs tabular-nums text-emerald-400">
                  {EDUCATION_INFO.timeline}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold leading-snug text-slate-50 sm:text-xl">
                {EDUCATION_INFO.degree}
              </h3>

              <div className="mt-3 flex items-center gap-2 text-sm text-slate-300">
                <MapPin className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <span>{EDUCATION_INFO.institution}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
