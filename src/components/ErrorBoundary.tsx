import React from 'react';
import { Heart, RefreshCw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Comfort World caught render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FFF8F0] text-[#54354D] flex items-center justify-center p-6 text-center">
          <div className="max-w-md rounded-3xl p-8 bg-white/85 border-2 border-[#F8C8DC] shadow-xl space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#F8C8DC]/50 flex items-center justify-center">
              <Heart size={28} className="text-[#EFA6B8] fill-[#EFA6B8]" />
            </div>
            <h1 className="text-2xl font-serif font-bold">
              Sending You a Warm Hug 💗
            </h1>
            <p className="text-sm text-[#54354D]/80 leading-relaxed">
              Your browser needed a little breather loading the 3D animations. Tap below to refresh gently.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-[#EFA6B8] to-[#F8C8DC] text-[#54354D] font-semibold text-sm shadow inline-flex items-center gap-2"
            >
              <RefreshCw size={16} />
              <span>Reload Gently</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
