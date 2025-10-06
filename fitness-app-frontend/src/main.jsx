import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { Provider } from 'react-redux';
import { store } from './app/store';
import { AuthProvider } from 'react-oauth2-code-pkce';
import './index.css';
import { authConfig } from './authConfig..js';

ReactDOM.createRoot(document.getElementById('root')).render(
  <AuthProvider authConfig={authConfig} loadingComponent={<div>loading....</div>}>
    <Provider store={store}>
      <App />
    </Provider>
  </AuthProvider>
);
