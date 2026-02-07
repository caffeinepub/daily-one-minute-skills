import { Component, type ReactNode } from 'react';
import DeploymentInfo from './components/DeploymentInfo';
import RuntimeDiagnostics from './components/RuntimeDiagnostics';

// Error Boundary Component
class ErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; error: Error | null; errorInfo: string | null }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: { componentStack: string }) {
    console.error('Error caught by boundary:', error, errorInfo);
    this.setState({
      error,
      errorInfo: errorInfo.componentStack
    });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
          <div className="max-w-2xl w-full bg-destructive/10 border-2 border-destructive rounded-lg p-6">
            <h1 className="text-2xl font-bold text-destructive mb-4">
              Runtime Error Detected
            </h1>
            <div className="space-y-4">
              <div>
                <h2 className="font-semibold text-foreground mb-2">Error Message:</h2>
                <pre className="bg-background p-3 rounded border border-border overflow-auto text-sm">
                  {this.state.error?.message || 'Unknown error'}
                </pre>
              </div>
              {this.state.error?.stack && (
                <div>
                  <h2 className="font-semibold text-foreground mb-2">Stack Trace:</h2>
                  <pre className="bg-background p-3 rounded border border-border overflow-auto text-xs max-h-64">
                    {this.state.error.stack}
                  </pre>
                </div>
              )}
              {this.state.errorInfo && (
                <div>
                  <h2 className="font-semibold text-foreground mb-2">Component Stack:</h2>
                  <pre className="bg-background p-3 rounded border border-border overflow-auto text-xs max-h-64">
                    {this.state.errorInfo}
                  </pre>
                </div>
              )}
              <p className="text-sm text-muted-foreground mt-4">
                Component: <strong>Frontend Render</strong> | This error occurred during React component rendering.
              </p>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background">
        <header className="border-b border-border bg-card">
          <div className="container mx-auto px-4 py-4">
            <h1 className="text-2xl font-bold text-foreground">Daily One-Minute Skills</h1>
            <p className="text-sm text-muted-foreground">Access your live app using the link below</p>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="space-y-6 max-w-4xl mx-auto">
            <DeploymentInfo />
            <RuntimeDiagnostics />
          </div>
        </main>

        <footer className="border-t border-border mt-16 py-6">
          <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
            © 2026. Built with ❤️ using{' '}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </div>
        </footer>
      </div>
    </ErrorBoundary>
  );
}

export default App;
