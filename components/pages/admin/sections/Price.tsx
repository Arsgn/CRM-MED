'use client'
import { FC } from 'react';
import scss from './Price.module.scss';

export const Price : FC = () => {
    return (
        <section className={scss.Price }>
            <div className='container'>
                <div className={scss.content}>Price </div>
            </div>
        </section>
    );
};
