import { useEffect, useState } from 'react';
import { resumeVariants } from '@/data/resumes';
import type { ResumeVariantId } from '@/types';

export type AvailabilityMap = Readonly<Record<ResumeVariantId, boolean>>;

const INITIAL: AvailabilityMap = {
  'ai-engineering': false,
  'mobile-security': false,
  'digital-banking': false,
};

/**
 * Probes each resume path with a HEAD request so the UI can only offer a
 * download once a real PDF has been placed in /public/resume. No placeholder
 * files ship with the project, and a missing file is shown as missing.
 *
 * A dev server that rewrites unknown paths to index.html would answer 200 for
 * an absent PDF, so the content type is checked as well.
 */
export function useResumeAvailability(): { availability: AvailabilityMap; checked: boolean } {
  const [availability, setAvailability] = useState<AvailabilityMap>(INITIAL);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function probe() {
      const results = await Promise.all(
        resumeVariants.map(async (variant) => {
          try {
            const response = await fetch(variant.file, {
              method: 'HEAD',
              signal: controller.signal,
            });
            const type = response.headers.get('content-type') ?? '';
            const isPdf = type.includes('pdf') || type === '';
            return [variant.id, response.ok && isPdf] as const;
          } catch {
            return [variant.id, false] as const;
          }
        }),
      );

      if (!active) return;
      setAvailability(Object.fromEntries(results) as AvailabilityMap);
      setChecked(true);
    }

    void probe();

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  return { availability, checked };
}
