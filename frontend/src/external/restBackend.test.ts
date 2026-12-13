import fetchMock from 'fetch-mock';
import { test, expect, afterEach, beforeEach } from 'vitest';

import { backendFeil, httpFeil } from './feil';
import * as RestBackend from './restBackend';

const restBackend = RestBackend.restBackend(true);

beforeEach(() => {
    fetchMock.mockGlobal();
});

afterEach(() => {
    fetchMock.removeRoutes();
    fetchMock.clearHistory();
    fetchMock.unmockGlobal();
});

test('ok fra backend er ok', async () => {
    fetchMock.get('http://localhost:8080/api/person/', { foo: 'bar' });
    expect(await restBackend.personForPersonPseudoId('foo')).toEqual({ foo: 'bar' });
});

test('Feil fra backend kan legge ved feildto i body for mer detaljer', async () => {
    fetchMock.get('http://localhost:8080/api/person/', {
        status: 418,
        body: JSON.stringify({ error_id: 'FOO', description: 'Bad' }),
    });
    const thrownError = await getBackendFeil(async () => restBackend.personForPersonPseudoId('foo'));
    expect(thrownError?.feilId).toBe('FOO');
    expect(thrownError?.message).toContain('Feil fra server');
    expect(thrownError?.message).toContain('Bad');
});

test('Feil fra backend uten gyldig feildto blir fortsatt backendfeil', async () => {
    fetchMock.get('http://localhost:8080/api/person/', {
        status: 418,
    });

    const thrownError = await getBackendFeil(async () => restBackend.personForPersonPseudoId('foo'));

    expect(thrownError?.feilId).toBe(undefined);
    expect(thrownError?.message).toContain('Feil fra server');
});

test('Feil fra nettverksstacke reject gir httpError', async () => {
    fetchMock.get('http://localhost:8080/api/person/', {
        throws: Error('Connection refused'),
    });
    const thrownError = await getHttpFeil(async () => restBackend.personForPersonPseudoId('foo'));

    expect(thrownError?.message).toBe('Feil under nettverkskall: Connection refused');
    expect(thrownError?.cause).toBeInstanceOf(Error);
});

async function getBackendFeil(f: () => Promise<any>): Promise<backendFeil> {
    try {
        await f();
    } catch (e) {
        if (e instanceof backendFeil) {
            return e;
        }
        throw Error();
    }
    throw Error();
}

async function getHttpFeil(f: () => Promise<any>): Promise<httpFeil> {
    try {
        await f();
    } catch (e) {
        if (e instanceof httpFeil) {
            return e;
        }
        console.log('haha', e);
        throw Error();
    }
    console.log('ha');
    throw Error();
}
