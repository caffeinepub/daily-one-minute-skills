import { useEffect, useState } from 'react';
import { useActor } from '../hooks/useActor';
import { useInternetIdentity } from '../hooks/useInternetIdentity';

interface DiagnosticResult {
  component: string;
  status: 'success' | 'error' | 'checking';
  message: string;
  error?: string;
}

function RuntimeDiagnostics() {
  const { actor, isFetching } = useActor();
  const { loginStatus, identity } = useInternetIdentity();
  const [diagnostics, setDiagnostics] = useState<DiagnosticResult[]>([]);

  useEffect(() => {
    const results: DiagnosticResult[] = [];

    // Check Internet Identity initialization
    if (loginStatus === 'loginError') {
      results.push({
        component: 'Internet Identity',
        status: 'error',
        message: 'Failed to initialize Internet Identity',
        error: 'Internet Identity initialization error'
      });
    } else if (loginStatus === 'initializing') {
      results.push({
        component: 'Internet Identity',
        status: 'checking',
        message: 'Initializing Internet Identity...'
      });
    } else {
      results.push({
        component: 'Internet Identity',
        status: 'success',
        message: `Internet Identity initialized (status: ${loginStatus})`
      });
    }

    // Check backend actor connectivity
    if (isFetching) {
      results.push({
        component: 'Backend Actor',
        status: 'checking',
        message: 'Connecting to backend canister...'
      });
    } else if (actor) {
      results.push({
        component: 'Backend Actor',
        status: 'success',
        message: 'Backend actor initialized successfully'
      });
    } else {
      results.push({
        component: 'Backend Actor',
        status: 'error',
        message: 'Backend actor not available',
        error: 'Actor initialization returned null or undefined'
      });
    }

    // Check identity status
    if (identity) {
      results.push({
        component: 'Identity',
        status: 'success',
        message: `Identity available: ${identity.getPrincipal().toString().substring(0, 20)}...`
      });
    } else {
      results.push({
        component: 'Identity',
        status: 'success',
        message: 'Anonymous identity (not logged in)'
      });
    }

    setDiagnostics(results);
  }, [actor, isFetching, loginStatus, identity]);

  const hasErrors = diagnostics.some(d => d.status === 'error');
  const allSuccess = diagnostics.every(d => d.status === 'success');

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-foreground mb-4">Runtime Diagnostics</h2>
      
      <div className="space-y-4">
        {diagnostics.map((diagnostic, index) => (
          <div
            key={index}
            className={`p-4 rounded border ${
              diagnostic.status === 'success'
                ? 'bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900'
                : diagnostic.status === 'error'
                ? 'bg-destructive/10 border-destructive/20'
                : 'bg-muted border-border'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5">
                {diagnostic.status === 'success' && (
                  <span className="text-green-600 dark:text-green-400 text-lg">✓</span>
                )}
                {diagnostic.status === 'error' && (
                  <span className="text-destructive text-lg">✗</span>
                )}
                {diagnostic.status === 'checking' && (
                  <span className="text-muted-foreground text-lg">⋯</span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground text-sm">
                  {diagnostic.component}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {diagnostic.message}
                </p>
                {diagnostic.error && (
                  <pre className="mt-2 p-2 bg-background rounded text-xs overflow-auto border border-border">
                    {diagnostic.error}
                  </pre>
                )}
              </div>
            </div>
          </div>
        ))}

        <div className={`mt-6 p-4 rounded border ${
          hasErrors
            ? 'bg-destructive/10 border-destructive/20'
            : allSuccess
            ? 'bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900'
            : 'bg-muted border-border'
        }`}>
          <h3 className="font-semibold text-foreground mb-2">Overall Status</h3>
          {hasErrors ? (
            <p className="text-sm text-destructive">
              ⚠️ Some components failed to initialize. Check the error details above.
              <br />
              <strong>Attribution:</strong> Backend connectivity or frontend initialization issue.
            </p>
          ) : allSuccess ? (
            <p className="text-sm text-green-700 dark:text-green-300">
              ✅ All systems operational. The app is ready for use.
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">
              ⏳ Initialization in progress...
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default RuntimeDiagnostics;
