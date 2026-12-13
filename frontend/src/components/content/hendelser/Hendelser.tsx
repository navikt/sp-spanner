import { compareAsc } from 'date-fns/compareAsc';
import { useAtom } from 'jotai';
import React from 'react';

import { Box, HStack, Switch, TextField } from '@navikt/ds-react';

import { Hendelsekontekst } from '../../../state/model';
import {
    hendelseprefix,
    skjulPåminnelserState,
    snuPåHendelseListenState,
    visBareFeilState,
} from '../../../state/state';
import { Hendelse } from './Hendelse';

const erPåminnelse = (kontekst: Hendelsekontekst) =>
    kontekst.kontekstType == 'Påminnelse' || kontekst.kontekstType == 'Utbetalingshistorikk';

const harFeil = (kontekst: Hendelsekontekst) => kontekst.harError || kontekst.harWarning;

export const Hendelser = ({ hendelser }: { hendelser: Hendelsekontekst[] }) => {
    const [visBareFeil, setVisBareFeil] = useAtom(visBareFeilState);
    const [skjulPåminnelser, setSkjulPåminnelser] = useAtom(skjulPåminnelserState);
    const [snuPåListen, setSnuPåListen] = useAtom(snuPåHendelseListenState);
    const [prefix, setPrefix] = useAtom(hendelseprefix);
    const toggleVisBareFeil = () => setVisBareFeil(!visBareFeil);
    const toggleVisPåminnelser = () => setSkjulPåminnelser(!skjulPåminnelser);
    const toggleSnuPåListen = () => setSnuPåListen(!snuPåListen);
    const harRettPrefix = (kontekst: Hendelsekontekst) =>
        kontekst.kontekstType.toLowerCase().startsWith(prefix.toLowerCase());
    const oppdaterPrefix = (e: React.FormEvent<HTMLInputElement>) => {
        setPrefix(e.currentTarget.value);
    };

    const filtrerteHendelser = hendelser
        .filter((it) => !skjulPåminnelser || !erPåminnelse(it) || harFeil(it))
        .filter((it) => !visBareFeil || harFeil(it))
        .filter((it) => harRettPrefix(it));

    const sorterteHendelser = snuPåListen
        ? filtrerteHendelser.sort((a, b) => compareAsc(a.opprettet, b.opprettet))
        : filtrerteHendelser.sort((a, b) => compareAsc(b.opprettet, a.opprettet));

    return (
        <Box background="default">
            <HStack gap="space-16">
                <Switch size="small" onChange={(_) => toggleVisBareFeil()}>
                    Bare feil
                </Switch>
                <Switch size="small" checked={skjulPåminnelser} onChange={(_) => toggleVisPåminnelser()}>
                    Skjul påminnelser og utbetalingshistorikk
                </Switch>
                <Switch size="small" checked={snuPåListen} onChange={(_) => toggleSnuPåListen()}>
                    Snu på listen
                </Switch>
                <TextField
                    id={'hendelseprefix_input'}
                    size={'small'}
                    onInput={(e) => oppdaterPrefix(e)}
                    label={'prefix (optional)'}
                ></TextField>
            </HStack>
            {sorterteHendelser.map((it) => {
                return (!visBareFeil || it.harError || it.harWarning) && <Hendelse kontekst={it} key={it.id} />;
            })}
        </Box>
    );
};
