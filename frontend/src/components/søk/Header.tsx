import { useAtom } from 'jotai';
import React, { PropsWithChildren } from 'react';
import { Link } from 'react-router-dom';

import { MoonIcon, SunIcon } from '@navikt/aksel-icons';
import { Button, InternalHeader, Spacer } from '@navikt/ds-react';

import { useQuery } from '@tanstack/react-query';

import { themeAtom } from '../../state/state';
import { isEasterPeriod } from '../../utils/isEaster';
import { GodPåske } from './påskebilder/GodPåske';

import styles from './Header.module.css';

const imgBg = '/background/DoomsdayBakgrunn.svg';
const easterLightBg = '/easter/PåskeLightmodeBakgrunn.svg';
const easterDarkBg = '/easter/PåskeDarkmodeBakgrunn.svg';

export const Header = ({ children }: PropsWithChildren) => {
    const [theme, setTheme] = useAtom(themeAtom);
    const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');
    const isPåske = isEasterPeriod();

    const hentBrukerinfo = async () => {
        return await fetch('/api/meg').then((response) => response.json());
    };
    const { isLoading, isError, data } = useQuery({ queryKey: ['brukerinfo'], queryFn: hentBrukerinfo });

    const navn = isLoading ? '[laster]' : isError ? '[feil]' : (data?.navn ?? '[ukjent]');
    const ident = isLoading ? '[laster]' : isError ? '[feil]' : (data?.ident ?? '[ukjent]');
    const backgroundImage = isPåske ? `url(${theme === 'dark' ? easterDarkBg : easterLightBg})` : `url(${imgBg})`;

    return (
        <InternalHeader className={styles.InternalHeader} style={{ backgroundImage }}>
            <InternalHeader.Title href="/">
                <span className={styles.SpannSpan}>🪣</span>er
            </InternalHeader.Title>
            {children}
            {isPåske && <GodPåske />}
            <Spacer />
            <Button
                variant="tertiary-neutral"
                icon={
                    theme === 'dark' ? <SunIcon title="Bytt til lyst tema" /> : <MoonIcon title="Bytt til mørkt tema" />
                }
                onClick={toggleTheme}
            />
            <Link to={'/hotkeys'} className={styles.Lenke}>
                Hotkeys
            </Link>
            <InternalHeader.User className={styles.User} name={navn} description={ident} />
        </InternalHeader>
    );
};
