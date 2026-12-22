import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('Birthday website render error:', error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <main className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-pink-100 via-purple-100 to-rose-100 text-purple-950">
          <section className="w-full max-w-xl rounded-3xl bg-white/90 p-7 shadow-xl border border-pink-200">
            <p className="text-sm font-bold uppercase tracking-widest text-pink-600">A little technical pause</p>
            <h1 className="mt-3 text-3xl font-bold">The birthday page hit an error.</h1>
            <p className="mt-3 text-sm leading-6">Please send Roshan this error so it can be fixed:</p>
            <pre className="mt-4 whitespace-pre-wrap break-words rounded-xl bg-purple-50 p-4 text-xs text-purple-950">{String(this.state.error?.stack || this.state.error?.message || this.state.error)}</pre>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 rounded-full bg-purple-600 px-5 py-3 font-semibold text-white"
            >
              Reload birthday page
            </button>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}

const rootElement = document.getElementById('root');

if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <AppErrorBoundary>
        <App />
      </AppErrorBoundary>
    </React.StrictMode>
  );
}
