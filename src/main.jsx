import React, { useState, useEffect } from 'react'; // 补上Hook导入
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import {
  registerPWA,
  triggerSWUpdate,
  triggerInstallPrompt,
  shouldShowIOSInstallGuide
} from './pwa';

function Root() {
  const [needRefresh, setNeedRefresh] = useState(false);
  const [installReady, setInstallReady] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  useEffect(() => {
    registerPWA({
      onNeedRefresh: setNeedRefresh,
      onInstallReady: setInstallReady
    });

    const dismissed = window.localStorage.getItem('ios-install-guide-dismissed');
    if (!dismissed && shouldShowIOSInstallGuide()) {
      setShowIOSGuide(true);
    }
  }, []);

  const handleCloseIOSGuide = () => {
    window.localStorage.setItem('ios-install-guide-dismissed', '1');
    setShowIOSGuide(false);
  };

  return (
    <App
      needRefresh={needRefresh}
      onRefreshApp={async () => {
        await triggerSWUpdate();
      }}
      installReady={installReady}
      onInstallApp={async () => {
        await triggerInstallPrompt();
        setInstallReady(false);
      }}
      showIOSGuide={showIOSGuide}
      onCloseIOSGuide={handleCloseIOSGuide}
    />
  );
}

// 只保留一次渲染，且标签正确闭合
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);