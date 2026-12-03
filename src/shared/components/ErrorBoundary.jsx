'use client';

import { Component } from 'react';

import ErrorState from './ErrorState';

/** Un fallo al dibujar una parte no tumba la pantalla entera. */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <ErrorState
        message={`No pudimos mostrar ${this.props.name}.`}
        onRetry={() => this.setState({ failed: false })}
      />
    );
  }
}
