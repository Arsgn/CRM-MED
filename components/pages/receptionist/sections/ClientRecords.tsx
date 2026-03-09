'use client'
import { FC } from 'react';
import scss from './ClientRecords.module.scss';

const ClientRecords: FC = () => {
    return (
        <section className={scss.ClientRecords}>
            <div className='container'>
                <div className={scss.content}>ClientRecords</div>
            </div>
        </section>
    );
};

export default ClientRecords;