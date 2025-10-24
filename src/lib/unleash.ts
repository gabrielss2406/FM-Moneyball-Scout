import { IConfig } from '@unleash/proxy-client-react';

const unleashConfig: IConfig = {
  url: import.meta.env.VITE_UNLEASH_URL as string,
  clientKey: import.meta.env.VITE_UNLEASH_CLIENT_KEY as string,
  appName: import.meta.env.VITE_UNLEASH_APP_NAME as string,
  logLevel: 'debug',
};

export default unleashConfig;
