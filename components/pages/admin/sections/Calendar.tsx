'use client'
import { FC } from 'react';
import scss from './Calendar.module.scss';

export const Calendar: FC = () => {
    return (
        <section className={scss.Calendar}>
            <div className='container'>
                <div className={scss.content}>Calendar</div>
            </div>
        </section>
    );
};
