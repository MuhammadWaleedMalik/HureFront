'use client';
import React from 'react';
import App from './App';
import './index.css';
import "./i18n.ts";
import { Provider } from "react-redux";
import { store } from './redux/Store';
import { BrowserRouter } from 'react-router-dom';
export default function SiteView() {
  return <div id="root"><React.StrictMode>
          <Provider store={store}>
            <BrowserRouter> {/* ✅ Wrap App in BrowserRouter */}
              <App />
            </BrowserRouter>
          </Provider>   
    </React.StrictMode></div>;
}
