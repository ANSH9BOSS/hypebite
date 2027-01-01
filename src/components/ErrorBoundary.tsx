import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Keep error details strictly out of user-facing UI
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="flex min-h-screen flex-col items-center justify-center bg-[#090909] px-6 text-center text-white"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-400">Hypebite Hosting</p>
          <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">Something went wrong</h1>
          <p className="mt-2 max-w-md text-sm text-zinc-400">
            This page encountered an unexpected issue. Your data and services are unaffected.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => this.setState({ hasError: false })}
              className="inline-flex min-h-10 items-center rounded-xl bg-white px-5 text-sm font-semibold text-black hover:opacity-90"
            >
              Try again
            </button>
            <a
              href="/"
              className="inline-flex min-h-10 items-center rounded-xl border border-white/20 px-5 text-sm font-medium text-white hover:bg-white/10"
            >
              Return home
            </a>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
