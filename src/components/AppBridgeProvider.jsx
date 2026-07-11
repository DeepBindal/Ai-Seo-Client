import { createApp } from '@shopify/app-bridge';
import { useMemo, createContext, useContext } from 'react';

const AppBridgeContext = createContext(null);

export const useAppBridge = () => {
  return useContext(AppBridgeContext);
};

const AppBridgeProvider = ({ config, children }) => {
  const appBridge = useMemo(() => createApp(config), [config]);

  return (
    <AppBridgeContext.Provider value={appBridge}>
      {children}
    </AppBridgeContext.Provider>
  );
};

export default AppBridgeProvider;
