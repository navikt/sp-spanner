import React from 'react';

import { ArbeidsgiverDto } from '../../state/dto';
import { ArbeidsgiverSummary } from './ArbeidsgiverSummary';
import { ExpandToggle } from './ExpandToggle';
import SelectableTreeNode from './SelectableTreeNode';
import { Utbetalinger } from './Utbetalinger';
import { Vedtaksperioder } from './Vedtaksperioder';

import styles from './PersonTree.module.css';

interface ArbeidsgiverNodeProps {
    arbeidsgiver: ArbeidsgiverDto;
    valgteTing: string[];
    toggleValgtTing: (e: React.MouseEvent, ting: string) => void;
    toggleUtvidet: () => void;
    erUtvidet: boolean;
    visForkastede: boolean;
    visBehandlinger: boolean;
}

export const ArbeidsgiverNode = ({
    arbeidsgiver,
    erUtvidet,
    toggleUtvidet,
    visForkastede,
    visBehandlinger,
    valgteTing,
    toggleValgtTing,
}: ArbeidsgiverNodeProps) => {
    return (
        <>
            <div className={styles.ArbeidsgiverNode}>
                <ExpandToggle isExpanded={erUtvidet} onClick={toggleUtvidet} />
                <SelectableTreeNode indent={0} valgteTing={valgteTing} ting={arbeidsgiver.id} vedValg={toggleValgtTing}>
                    <ArbeidsgiverSummary arbeidsgiver={arbeidsgiver} />
                </SelectableTreeNode>
            </div>
            {erUtvidet && (
                <>
                    <Vedtaksperioder
                        arbeidsgiver={arbeidsgiver}
                        valgteTing={valgteTing}
                        visForkastede={visForkastede}
                        visBehandlinger={visBehandlinger}
                        toggleValgtTing={toggleValgtTing}
                    />
                    <Utbetalinger
                        arbeidsgiver={arbeidsgiver}
                        valgteTing={valgteTing}
                        toggleValgtTing={toggleValgtTing}
                    />
                </>
            )}
        </>
    );
};
