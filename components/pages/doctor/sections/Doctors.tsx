'use client'
import { FC } from 'react';
import scss from './Doctors.module.scss';

const Doctors: FC = () => {
    return (
        <section className={scss.Doctors}>
            <div className='container'>
                <div className={scss.content}>Doctors</div>
            </div>
        </section>
    );
};

export default Doctors;