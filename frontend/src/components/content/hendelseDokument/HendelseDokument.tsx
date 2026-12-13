import classNames from 'classnames';
import { useAtomValue, useSetAtom } from 'jotai';
import React from 'react';

import { XMarkIcon } from '@navikt/aksel-icons';

import ReactJson from '@microlink/react-json-view';
import { useQuery } from '@tanstack/react-query';

import { useBackend } from '../../../external/backend';
import { KontekstDto, MeldingDto } from '../../../state/dto';
import { themeAtom, åpneHendelseDokumentState } from '../../../state/state';
import { Card } from '../../Card';
import { Feilmelding } from '../../Feilmelding';
import { Spinner } from '../../Spinner';

import styles from './HendelseDokument.module.css';

export const HendelseDokument = React.memo<{ kontekst: KontekstDto }>(function HendelseDokument({ kontekst }) {
    const setÅpneHendelser = useSetAtom(åpneHendelseDokumentState);
    const fjernFraÅpneHendelser = () =>
        setÅpneHendelser((prev: KontekstDto[]) => prev.filter((hendelse) => hendelse !== kontekst));

    if (kontekst.kontekstMap.meldingsreferanseId == undefined) {
        throw Error('Kontekst mangler meldingsreferanse, burde ikke kunne skje');
    }

    return (
        <Card>
            Meldingsreferanse: {kontekst.kontekstMap.meldingsreferanseId}
            <button
                className={classNames(styles.LukkHendelseButton)}
                aria-label="Lukk hendelse dokument"
                onClick={fjernFraÅpneHendelser}
            >
                <XMarkIcon color="black" />
            </button>
            <br />
            <br />
            <HendelseJson meldingsReferanse={kontekst.kontekstMap.meldingsreferanseId} />
        </Card>
    );
});

export type FetchHendelseProps = {
    meldingsReferanse: string;
};

const HendelseJson = (props: FetchHendelseProps) => {
    const backend = useBackend();
    const theme = useAtomValue(themeAtom);
    const { isLoading, isError, data, error } = useQuery<MeldingDto>({
        queryKey: ['melding', props.meldingsReferanse],
        queryFn: () => backend.hendelseForRef(props.meldingsReferanse),
    });
    try {
        if (isLoading) {
            return <Spinner />;
        }
        if (isError) {
            return <Feilmelding feil={error} />;
        }
        if (data === undefined) {
            return <Spinner />;
        }
        return (
            <ReactJson
                theme={theme === 'light' ? 'summerfruit:inverted' : 'chalk'}
                src={data}
                name={null}
                collapsed={1}
                sortKeys={true}
            />
        );
    } catch (error) {
        return <Feilmelding feil={error} />;
    }
};
