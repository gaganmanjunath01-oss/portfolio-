import { Award, CheckCircle2 } from 'lucide-react';
import { CERTIFICATIONS, HIGHLIGHTS } from '../data/portfolioData';

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Certifications &amp; Highlights
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Verified coursework credentials alongside practical development milestones.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Certifications Card */}
          <div className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-6 backdrop-blur-md sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-slate-50">
                Certifications
              </h3>
            </div>

            <ul className="mt-6 divide-y divide-slate-800/80">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={cert.title}
                  className="flex flex-col justify-between gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                >
                  <span className="text-sm font-medium leading-relaxed text-slate-100 sm:text-base">
                    {cert.title}
                  </span>
                  <span className="shrink-0 font-mono text-xs font-medium text-cyan-300">
                    {cert.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Highlights Card */}
          <div className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-6 backdrop-blur-md sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-slate-50">
                Key Highlights
              </h3>
            </div>

            <ul className="mt-6 divide-y divide-slate-800/80">
              {HIGHLIGHTS.map((highlight) => (
                <li
                  key={highlight}
                  className="py-4 text-sm leading-relaxed text-slate-300 first:pt-0 last:pb-0 sm:text-base"
                >
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
