import { Component, type ErrorInfo, type ReactNode } from "react";

// A white screen tells nobody anything. If the engine throws, say what threw and
// where, legibly, on the device it happened on.
export class Boundary extends Component<{ children: ReactNode }, { err: Error | null; info: string }> {
  state = { err: null as Error | null, info: "" };

  static getDerivedStateFromError(err: Error) {
    return { err, info: "" };
  }

  componentDidCatch(err: Error, info: ErrorInfo) {
    this.setState({ err, info: (info.componentStack ?? "").split("\n").slice(0, 6).join("\n") });
  }

  render() {
    const { err, info } = this.state;
    if (!err) return this.props.children;
    return (
      <div className="boundary">
        <h1>RAMANI stopped</h1>
        <p className="boundary-msg">{err.name}: {err.message}</p>
        {err.stack && <pre className="boundary-pre">{err.stack.split("\n").slice(0, 8).join("\n")}</pre>}
        {info && <pre className="boundary-pre">{info}</pre>}
        <p className="boundary-hint">
          Screenshot this and send it. The text above says what failed and where.
        </p>
      </div>
    );
  }
}
