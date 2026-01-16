
import React, { ErrorInfo, ReactNode } from 'react';
import { resetState } from '../utils/storage';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

// Using React.Component explicitly to resolve the error where 'props' was not found on the instance.
export class ErrorBoundary extends React.Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-purple-50 text-center">
          <h1 className="text-2xl font-bold text-purple-900 mb-4">Ops! Algo deu errado.</h1>
          <p className="text-purple-700 mb-8">
            Ocorreu um erro inesperado no aplicativo. Tente reiniciar os dados.
          </p>
          <button
            onClick={() => resetState()}
            className="px-6 py-3 bg-purple-600 text-white rounded-xl font-bold hover:bg-purple-700 transition"
          >
            Resetar App
          </button>
        </div>
      );
    }

    // Fix: Using React.Component explicitly ensures this.props is recognized
    return this.props.children;
  }
}
