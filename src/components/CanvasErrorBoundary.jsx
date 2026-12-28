import { Component } from 'react';

/**
 * Graceful fallback boundary when WebGL context creation fails or is unsupported.
 */
export class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    if (this.props.onError) {
      this.props.onError(error);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="glass-panel flex h-full w-full items-center justify-center rounded-3xl p-8 text-center">
            <div className="space-y-2">
              <div className="bg-aurora-primary mx-auto flex h-12 w-12 items-center justify-center rounded-2xl font-mono text-sm font-bold text-aurora-midnight">
                3D
              </div>
              <p className="text-sm font-medium text-aurora-white">Interactive 3D preview unavailable</p>
              <p className="text-xs text-aurora-lavender">WebGL acceleration is disabled in this environment.</p>
            </div>
          </div>
        )
      );
    }

    return this.props.children;
  }
}

export default CanvasErrorBoundary;
