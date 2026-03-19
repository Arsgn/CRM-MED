'use client'
import { FC } from 'react';
import scss from './Footer.module.scss';

const Footer: FC = () => {
    return (
        <footer className={scss.Footer}>
            <div className='container'>
                <div className={scss.content}>Footer
                    <ul>
                        <li>about</li>
                        <li>home</li>
                        <li>contact</li>
                        <li>next</li>
                    </ul>
                </div>
            </div>
        </footer>
    );
};

export default Footer;


