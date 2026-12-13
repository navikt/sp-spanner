import './index.css';

import { useAtomValue } from 'jotai';
import React from 'react';
import { createRoot } from 'react-dom/client';

import { Theme } from '@navikt/ds-react';

import * as query from '@tanstack/react-query';

import { App } from './components/App';
import { BackendContext } from './external/backend';
import { Environment } from './external/environment';
import '@navikt/ds-css';

import { hardCodedBackend } from './external/jsonBackend';
import { restBackend } from './external/restBackend';
import { themeAtom } from './state/state';

const backend = Environment.isDevelopment ? hardCodedBackend : restBackend(false);

const queryClient = new query.QueryClient({
    defaultOptions: {
        queries: {
            retryDelay: 500,
            retry: (failureCount: number, error: any) => error.status != 404 && failureCount < 1,
            refetchOnWindowFocus: false,
            gcTime: 0,
        },
    },
});

const ThemedApp = () => {
    const theme = useAtomValue(themeAtom);
    return (
        <Theme theme={theme}>
            <App />
        </Theme>
    );
};

const container = document.getElementById('root');
if (!container) throw new Error('Failed to find the root element');

const root = createRoot(container);
root.render(
    <React.StrictMode>
        <BackendContext.Provider value={backend}>
            <query.QueryClientProvider client={queryClient}>
                <ThemedApp />
            </query.QueryClientProvider>
        </BackendContext.Provider>
    </React.StrictMode>,
);
