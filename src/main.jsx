import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import CommunityPlatform from './CommunityPlatform';
import './styles/globals.css';

// Error boundary component
const ErrorBoundary = ({ children }) => {
  try {
    return children;
  } catch (error) {
    console.error('Error in app:', error);
    return (
      <div style={{ 
        padding: '50px', 
        backgroundColor: '#fee2e2', 
        minHeight: '100vh',
        fontFamily: 'Arial, sans-serif'
      }}>
        <h1 style={{ color: '#dc2626', fontSize: '32px', marginBottom: '20px' }}>
          ❌ Error in App
        </h1>
        <p style={{ fontSize: '18px', color: '#374151' }}>
          Error: {error.message}
        </p>
        <pre style={{ 
          marginTop: '20px', 
          padding: '15px', 
          backgroundColor: '#f3f4f6', 
          borderRadius: '8px',
          overflow: 'auto'
        }}>
          {error.stack}
        </pre>
      </div>
    );
  }
};

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <CommunityPlatform />
    </ErrorBoundary>
  </StrictMode>
);