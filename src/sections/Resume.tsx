import { Download, FileWarning } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { Card, Section, SectionHeading, Skeleton, TechChip } from '@/components/ui';
import { resumeVariants } from '@/data/resumes';
import { useResumeAvailability } from '@/hooks/useResumeAvailability';

/**
 * Resume downloads.
 *
 * Three role-specific variants. Each download link appears only once the real
 * PDF exists at its path — an unavailable variant is shown as unavailable
 * rather than linking to a file that would 404 or, worse, to a placeholder.
 */
export function Resume() {
  const { availability, checked } = useResumeAvailability();
  const availableCount = resumeVariants.filter((variant) => availability[variant.id]).length;

  return (
    <Section id="resume" width="wide">
      <SectionHeading
        id="resume"
        index="09"
        eyebrow="Resume"
        title="Three resumes, matched to the role"
        description="The same verified experience, ordered for the position being applied to. Choose the variant closest to the role you are hiring for."
      />

      <div className="grid gap-4 md:grid-cols-3">
        {resumeVariants.map((variant, index) => {
          const isAvailable = availability[variant.id];

          return (
            <Reveal key={variant.id} delay={index * 0.05} className="h-full">
              <Card className="flex h-full flex-col p-5 sm:p-6">
                <h3 className="text-[15px] font-semibold text-fg">{variant.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">
                  {variant.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {variant.focus.map((item) => (
                    <li key={item}>
                      <TechChip>{item}</TechChip>
                    </li>
                  ))}
                </ul>

                <div className="mt-5">
                  {!checked ? (
                    <Skeleton className="h-11 w-full" />
                  ) : isAvailable ? (
                    <a
                      href={variant.file}
                      download
                      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 text-sm font-medium text-accent-fg transition-all duration-200 hover:brightness-110"
                    >
                      <Download size={16} strokeWidth={2} aria-hidden />
                      Download PDF
                    </a>
                  ) : (
                    <p className="flex items-start gap-2 rounded-lg border border-dashed border-border-strong bg-bg-subtle/50 px-3 py-2.5 text-xs leading-relaxed text-fg-subtle">
                      <FileWarning size={14} className="mt-0.5 shrink-0" aria-hidden />
                      <span>
                        Not yet uploaded. This variant becomes downloadable as soon as the PDF is
                        added.
                      </span>
                    </p>
                  )}
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>

      {checked && availableCount === 0 ? (
        <Reveal delay={0.1}>
          <p className="mt-6 rounded-[var(--radius-card)] border border-dashed border-border-strong bg-bg-subtle/40 p-5 text-sm leading-relaxed text-fg-muted">
            No resume PDFs are published yet. To enable the downloads, place the files at the paths
            listed in <code className="font-mono text-xs text-fg">src/data/resumes.ts</code> under{' '}
            <code className="font-mono text-xs text-fg">public/resume/</code>. Nothing here links to
            a placeholder file.
          </p>
        </Reveal>
      ) : null}
    </Section>
  );
}
