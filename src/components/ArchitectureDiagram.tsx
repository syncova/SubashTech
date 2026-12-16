import { ChevronDown } from 'lucide-react';
import type { ArchitectureLayer } from '@/types';

interface Props {
  layers: readonly ArchitectureLayer[];
  caption?: string;
}

/**
 * Layered architecture diagram.
 *
 * Rendered as an ordered list of boxes with arrows between them rather than an
 * image, so it stays readable at every width, works in both themes, and is
 * announced in order by a screen reader.
 */
export function ArchitectureDiagram({ layers, caption }: Props) {
  return (
    <figure className="rounded-[var(--radius-card)] border border-border-base bg-bg-subtle/40 p-5 sm:p-7">
      <ol className="flex flex-col items-stretch gap-0">
        {layers.map((layer, index) => (
          <li key={layer.name} className="flex flex-col items-center">
            <div className="w-full rounded-lg border border-border-strong bg-surface px-4 py-3.5 text-center shadow-card">
              <p className="font-mono text-[13px] font-medium text-fg">{layer.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-fg-muted">{layer.detail}</p>
            </div>

            {index < layers.length - 1 ? (
              <span className="flex h-8 items-center text-accent/70" aria-hidden>
                <ChevronDown size={18} strokeWidth={2} />
              </span>
            ) : null}
          </li>
        ))}
      </ol>

      {caption ? (
        <figcaption className="mt-5 text-center text-xs text-fg-subtle">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
