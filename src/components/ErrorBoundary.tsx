import React from 'react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends React.Component<Props, State> {
  state: State = {
    hasError: false,
    error: null,
  };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      let errorMessage = 'Something went wrong. Please try again later.';
      try {
        const firestoreError = JSON.parse(this.state.error?.message || '{}');
        if (firestoreError.error) {
          errorMessage = `Firestore Error: ${firestoreError.error}. Operation: ${firestoreError.operationType} on ${firestoreError.path}`;
        }
      } catch (e) {
        // Not a JSON error
      }

      return (
        <div className="min-h-screen flex items-center justify-center bg-background-dark text-white p-8">
          <div className="glass p-12 rounded-2xl max-w-2xl text-center">
            <h1 className="text-4xl font-serif text-secondary mb-6">A Momentary Interruption</h1>
            <p className="text-accent/70 mb-8">{errorMessage}</p>
            <button
              onClick={() => window.location.reload()}
              className="btn-luxury"
            >
              Refresh Experience
            </button>
          </div>
        </div>
      );
    }

    return (this as any).props.children;
  }
}

export default ErrorBoundary;
