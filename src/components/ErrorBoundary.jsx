import { Component } from "react";

// Keeps the page usable if WebGL is unavailable or the model fails to load.
export default class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error) {
    console.error("[3D hero] failed to render:", error);
    this.props.onError?.(error);
  }
  render() { return this.state.failed ? null : this.props.children; }
}
