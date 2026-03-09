'use client'
import { FC } from 'react';
import scss from './Reports.module.scss';

export const Reports: FC = () => {
    return (
        <section className={scss.Reports}>
            <div className='container'>
                <div className={scss.content}>Reports</div>
            </div>
        </section>
    );
};
