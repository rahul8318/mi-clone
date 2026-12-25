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
        <div className="min-h-screen bg-[#FCF7F0] text-[#2D2422] flex items-center justify-center p-6 text-center">
          <div className="max-w-md rounded-3xl p-8 bg-[#FFFDF8] border-2 border-[#F2A679]/50 shadow-xl space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FBE4DD] flex items-center justify-center">
              <Heart size={26} className="text-[#E07A5F] fill-[#E07A5F]" />
            </div>
            <h1 className="text-2xl font-serif font-bold">
              Sending You a Warm Hug 🧡
            </h1>
            <p className="text-sm text-[#2D2422]/75 leading-relaxed">
              Your browser needed a quick breather loading the 3D scene. Tap below to refresh gently.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 rounded-full bg-[#E07A5F] hover:bg-[#C85F45] text-[#FFFDF8] font-bold text-sm shadow inline-flex items-center gap-2"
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
