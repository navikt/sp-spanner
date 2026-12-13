import { MeldingDto, PersonDto, PersonPseudoIdDto } from '../state/dto';
import { Backend } from './backend';
import { lagfinnesIkkeFeil } from './feil';
import { jsonHendelse } from './jsonHendelse';
import { jsonPerson } from './jsonPerson1';
import { jsonPerson2 } from './jsonPerson2';
import json from './jsonPersonLokalFraSpleis.json';

const person1 = '0c48a7da-dab6-4a6c-b116-b24eec896933';
const person2 = 'ac427542-11e0-4f84-bb7e-1343b6103fa5';
const personLokal = 'fde700bb-997c-43e2-a7d7-ec60647421c2';

export const hardCodedBackend: Backend = {
    personPseudoIdForFnr(_fnr: string): Promise<PersonPseudoIdDto> {
        return Promise.resolve({ id: person1 });
    },
    personPseudoIdForAktørId(aktorid: string): Promise<PersonPseudoIdDto> {
        if (aktorid === '43') return Promise.resolve({ id: person2 });
        if (aktorid === '42') return Promise.resolve({ id: person1 });
        if (aktorid === 'lokal') return Promise.resolve({ id: personLokal });
        else return Promise.reject(lagfinnesIkkeFeil());
    },
    personForPersonPseudoId(personPseudoId: string): Promise<PersonDto> {
        if (personPseudoId === person2) return Promise.resolve(jsonPerson2);
        if (personPseudoId === person1) return Promise.resolve(jsonPerson);
        if (personPseudoId === personLokal) {
            try {
                return Promise.resolve(json);
            } catch (e) {
                // Catch error in case file doesn't exist or isn't valid JSON
                throw e;
            }
        }
        return Promise.reject(lagfinnesIkkeFeil());
    },
    hendelseForRef: function (_: string): Promise<MeldingDto> {
        return Promise.resolve(jsonHendelse);
    },
};
