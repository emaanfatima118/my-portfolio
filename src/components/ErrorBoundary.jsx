import { Component } from 'react';

/** Swallows render errors from a subtree (e.g. WebGL unavailable) instead of crashing the page. */
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.warn('Hero 3D scene failed to render, falling back gracefully.', error);
  }

  render() {
    if (this.state.hasError) return this.props.fallback ?? null;
    return this.props.children;
  }
}
