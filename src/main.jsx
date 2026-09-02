import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { Toaster } from 'react-hot-toast'
import store from './app/store.js'
import App from './app/App.jsx'
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#1F2937',
              color: '#F9FAFB',
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
              borderRadius: '12px',
              border: '1px solid rgba(255, 153, 51, 0.3)',
              boxShadow: '0 10px 25px -5px rgba(255, 153, 51, 0.15), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
              padding: '12px 16px',
            },
            success: {
              iconTheme: {
                primary: '#FF9933',
                secondary: '#FFFFFF',
              },
              style: {
                border: '1px solid rgba(255, 153, 51, 0.5)',
              },
            },
            error: {
              iconTheme: {
                primary: '#EF4444',
                secondary: '#FFFFFF',
              },
              style: {
                border: '1px solid rgba(239, 68, 68, 0.4)',
              },
            },
          }}
        />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>,
)

