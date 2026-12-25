import { Component, type ReactNode } from 'react';
import { errorText } from '../platform/store';

/** Keeps a failure in one view from blanking the whole window. */
export class Boundary extends Component<{ children: ReactNode }, { error: unknown }> {
  override state = { error: null as unknown };
  static getDerivedStateFromError(error: unknown) { return { error }; }
  override render() {
    if (this.state.error === null) return this.props.children;
    return (
      <div className="page">
        <h1>This page could not be shown</h1>
        <p className="callout alert" role="alert">{errorText(this.state.error)}</p>
        <div className="row"><button onClick={() => window.location.reload()}>Reload the app</button></div>
      </div>
    );
  }
}
