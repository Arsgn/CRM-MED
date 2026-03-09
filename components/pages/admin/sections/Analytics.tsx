'use client'
import { FC } from 'react';
import scss from './Analytics.module.scss';

export const Analytics: FC = () => {
    return (
        <section className={scss.Analytics}>
            <div className='container'>
                <div className={scss.content}>Analytics</div>
            </div>
        </section>
    );
};
