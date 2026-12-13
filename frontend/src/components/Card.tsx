import classNames from 'classnames';
import React from 'react';

import styles from './Card.module.css';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Card = ({ className, children, ...rest }: CardProps) => (
    <div className={classNames(styles.Card, className)} {...rest}>
        {children}
    </div>
);
