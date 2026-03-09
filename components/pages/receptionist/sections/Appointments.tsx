'use client'
import { FC } from 'react';
import scss from './Appointments.module.scss';

export const Appointments: FC = () => {
    return (
        <section className={scss.Appointments}>
            <div className='container'>
                <div className={scss.content}>Appointments</div>
            </div>
        </section>
    );
};
