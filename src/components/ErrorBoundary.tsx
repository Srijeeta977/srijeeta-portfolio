import { Component, type ErrorInfo, type ReactNode } from "react";
import { site } from "@/data/site";

type State = { failed: boolean };

/** Last-resort safety net: shows a calm message instead of a blank page if rendering ever throws. */
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Portfolio failed to render:", error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main role="alert" className="grid min-h-screen place-items-center bg-bg px-6 text-center text-ink">
        <div className="max-w-md">
          <p className="font-serif text-4xl">Something went wrong</p>
          <p className="mt-4 text-muted">
            This page could not be displayed. Please try reloading it, or reach me directly at{" "}
            <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-8 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-on-accent"
          >
            Reload page
          </button>
        </div>
      </main>
    );
  }
}
