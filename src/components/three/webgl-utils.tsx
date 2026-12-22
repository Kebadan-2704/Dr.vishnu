'use client';

import { Component, type ReactNode, useSyncExternalStore } from 'react';

let cachedWebGL: boolean | null = null;

export function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  if (cachedWebGL !== null) return cachedWebGL;
  try {
    const canvas = document.createElement('canvas');
    cachedWebGL = Boolean(
      window.WebGL2RenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    cachedWebGL = false;
  }
  return cachedWebGL;
}

const emptySubscribe = () => () => undefined;

export function useWebGLSupport(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    detectWebGLSupport,
    () => false
  );
}

interface ErrorBoundaryProps {
  readonly fallback: ReactNode;
  readonly children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class WebGLErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully switches to 2D anatomical fallback without polluting logs
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}
