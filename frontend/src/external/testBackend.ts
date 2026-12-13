import { MeldingDto, PersonDto, PersonPseudoIdDto } from '../state/dto';
import { Backend } from './backend';

export const testBackend = (
    testPersoner: PersonDto[] = [],
    errorPersoner: Record<string, Error> = {},
    testMeldinger: MeldingDto[] = [],
): Backend => {
    const aktorPersoner: Record<string, PersonDto> = testPersoner.reduce((old, person) => {
        return {
            ...old,
            [person.aktørId]: person,
        };
    }, {});

    const fnrPersoner: Record<string, PersonDto> = testPersoner.reduce((old, person) => {
        return {
            ...old,
            [person.fødselsnummer]: person,
        };
    }, {});

    const meldinger: Record<string, MeldingDto> = testMeldinger.reduce((old, melding) => {
        return {
            ...old,
            [melding.id]: melding,
        };
    }, {});

    return {
        hendelseForRef(meldingsreferanse: string): Promise<MeldingDto> {
            const melding = meldinger[meldingsreferanse];
            if (!melding) {
                throw Error(`No test fixture with ${meldingsreferanse}`);
            }
            return Promise.resolve(melding);
        },
        personPseudoIdForAktørId(aktørId: string): Promise<PersonPseudoIdDto> {
            return Promise.resolve({ id: aktørId });
        },

        personPseudoIdForFnr(fnr: string): Promise<PersonPseudoIdDto> {
            return Promise.resolve({ id: fnr });
        },

        personForPersonPseudoId(personPseudoId: string): Promise<PersonDto> {
            const person = aktorPersoner[personPseudoId];
            if (person) return Promise.resolve(person);
            const fnrperson = fnrPersoner[personPseudoId];
            if (fnrperson) return Promise.resolve(fnrperson);
            const testError = errorPersoner[personPseudoId];
            if (!testError) {
                throw Error(`No test fixture with ${personPseudoId}`);
            }
            return Promise.reject(testError);
        },
    };
};
