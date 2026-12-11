import React from 'react';
import ReactDOM from 'react-dom/client';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { AuthProvider } from './context/AuthContext';
import App from './App';

// Safely obtain Google Client ID from Vite or Create React App environment variables
const clientId =
  (typeof import.meta !== 'undefined' &&
    import.meta.env &&
    import.meta.env.VITE_GOOGLE_CLIENT_ID) ||
  (typeof process !== 'undefined' &&
    process.env &&
    process.env.REACT_APP_GOOGLE_CLIENT_ID) ||
  '';

// Log verification in browser console without exposing the actual sensitive token
console.log('Client ID loaded:', !!clientId);

if (!clientId) {
  console.warn(
    '[SkillBank Auth] Google Client ID is missing. Please set VITE_GOOGLE_CLIENT_ID in your .env file.'
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId={clientId || 'dummy-id-to-prevent-crash.apps.googleusercontent.com'}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </GoogleOAuthProvider>
  </React.StrictMode>
);
