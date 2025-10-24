import '@unleash/proxy-client-react';

declare module '@unleash/proxy-client-react' {
  interface IMutableContext {
    group?: string;
  }
}
