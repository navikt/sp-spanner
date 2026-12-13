import React from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import testingLibrary from '@testing-library/react';

import { App } from './components/App';
import { Backend, BackendContext } from './external/backend';
import { testBackend } from './external/testBackend';
import { PersonDto } from './state/dto';

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retryDelay: 0,
            retry: false,
        },
    },
});

type TestAppProps = {
    backend: Backend;
};

export const TestApp = (props: TestAppProps) => (
    <React.StrictMode>
        <BackendContext.Provider value={props.backend}>
            <QueryClientProvider client={queryClient}>
                <App />
            </QueryClientProvider>
        </BackendContext.Provider>
    </React.StrictMode>
);

export const testApp = (testPersoner: PersonDto[] = [], errorPersoner: Record<string, Error> = {}) => {
    const backend = testBackend(testPersoner, errorPersoner);
    return testingLibrary.render(<TestApp backend={backend} />);
};
