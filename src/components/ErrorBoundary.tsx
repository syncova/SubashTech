import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { Button } from '@/components/ui/Button';

interface Props {
  children: ReactNode;
  /** Name of the area being guarded, shown in the fallback copy. */
  area?: string;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

/**
 * Catches render errors so one broken section cannot blank the whole page.
 * Sections are wrapped individually (see HomePage) rather than once at the root.
 */
export class ErrorBoundary extends Component<Props, State> {
  override state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    // Kept to the console on purpose: no third-party error reporting is wired
    // up, and silently swallowing the error would make debugging impossible.
    console.error(`[${this.props.area ?? 'app'}] render error`, error, info.componentStack);
  }

  private readonly reset = () => this.setState({ hasError: false });

  override render() {
    if (!this.state.hasError) return this.props.children;
    if (this.props.fallback) return this.props.fallback;

    return (
      <div
        role="alert"
        className="mx-auto my-10 flex max-w-xl flex-col items-center gap-3 rounded-[var(--radius-card)] border border-dashed border-status-amber/40 bg-status-amber/5 px-6 py-10 text-center"
      >
        <h2 className="text-base font-semibold text-fg">
          This {this.props.area ?? 'section'} could not be displayed
        </h2>
        <p className="text-sm text-fg-muted">
          The rest of the page is unaffected. Reloading usually resolves it.
        </p>
        <Button variant="outline" size="sm" onClick={this.reset}>
          Try again
        </Button>
      </div>
    );
  }
}
