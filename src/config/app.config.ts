export interface AppConfig {
  app: {
    name: string;
    version: string;
  };
  theme: {
    defaultTheme: 'light' | 'dark';
  };
  compiler: {
    serviceUrl?: string;
  };
}

const getConfig = (): AppConfig => {
  return {
    app: {
      name: import.meta.env.VITE_APP_NAME || 'Java Practice Platform',
      version: import.meta.env.VITE_APP_VERSION || '1.0.0',
    },
    theme: {
      defaultTheme: (import.meta.env.VITE_DEFAULT_THEME as 'light' | 'dark') || 'dark',
    },
    compiler: {
      serviceUrl: import.meta.env.VITE_COMPILER_SERVICE_URL,
    },
  };
};

export const appConfig = getConfig();
