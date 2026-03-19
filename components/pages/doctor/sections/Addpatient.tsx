'use client'
import { FC, useState } from 'react';
import { useRouter } from 'next/navigation';
import scss from './AddPatient.module.scss';

/* ── Services mock ── */
const services = [
    { name: 'Консультация кардиолога',           price: '3 400 с' },
    { name: 'Консультация кардиолога (повторная)', price: '3 400 с' },
    { name: 'Стресс-ЭхоКТ',                      price: '5 500 с' },
    { name: 'Коронарография',                     price: '3 700 с' },
];

const statuses = ['Живая очередь', 'Продолжить', 'Отменённые'];

/* ── Icons ── */
const BackIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="15 18 9 12 15 6" />
    </svg>
);

/* ══════════════════════════════════
   STEP 1 — FORM
══════════════════════════════════ */
interface Step1Props {
    onNext: (data: IFormData) => void;
    onBack: () => void;
}

interface IFormData {
    fio: string;
    dob: string;
    gender: string;
    phone: string;
    dept: string;
    doctor: string;
    service: string;
    registrar: string;
    status: string;
    selectedService: string;
    time: string;
}

const Step1: FC<Step1Props> = ({ onNext, onBack }) => {
    const [form, setForm] = useState<IFormData>({
        fio: 'Мария Ивановна',
        dob: '1990-08-10',
        gender: 'Женский',
        phone: '550 841 433',
        dept: 'Кардиология',
        doctor: 'Елена - 404 кабинет',
        service: 'Консультация кардиолога',
        registrar: 'Артем Исанов',
        status: 'Живая очередь',
        selectedService: 'Консультация кардиолога',
        time: '18:00 - 20:00',
    });

    const set = (key: keyof IFormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        setForm(prev => ({ ...prev, [key]: e.target.value }));

    return (
        <>
            {/* Row 1: ФИО | Дата рождения | Пол */}
            <div className={scss.grid}>
                <div className={scss.field}>
                    <label>ФИО</label>
                    <input className={scss.input} value={form.fio} onChange={set('fio')} />
                </div>
                <div className={scss.field}>
                    <label>Дата рождения</label>
                    <input className={scss.input} type="date" value={form.dob} onChange={set('dob')} />
                </div>
                <div className={scss.field}>
                    <label>Пол</label>
                    <select className={scss.select} value={form.gender} onChange={set('gender')}>
                        <option>Женский</option>
                        <option>Мужской</option>
                    </select>
                </div>
            </div>

            {/* Row 2: Телефон | Отделение | Врач */}
            <div className={scss.grid}>
                <div className={scss.field}>
                    <label>Телефон номер</label>
                    <div className={scss.phoneRow}>
                        <select className={scss.phoneCode}>
                            <option>+996</option>
                            <option>+7</option>
                            <option>+1</option>
                        </select>
                        <input className={scss.input} value={form.phone} onChange={set('phone')} />
                    </div>
                </div>
                <div className={scss.field}>
                    <label>Отделение</label>
                    <select className={scss.select} value={form.dept} onChange={set('dept')}>
                        <option>Кардиология</option>
                        <option>Неврология</option>
                        <option>Терапия</option>
                        <option>УЗИ</option>
                    </select>
                </div>
                <div className={scss.field}>
                    <label>Врач</label>
                    <select className={scss.select} value={form.doctor} onChange={set('doctor')}>
                        <option>Елена - 404 кабинет</option>
                        <option>Алексей - 201 кабинет</option>
                        <option>Мария - 305 кабинет</option>
                    </select>
                </div>
            </div>

            {/* Row 3: Услуги | Регистратор + статус */}
            <div className={scss.grid}>
                <div className={scss.field}>
                    <label>Услуги врача</label>
                    <select className={scss.select} value={form.service} onChange={set('service')}>
                        <option>Консультация кардиолога</option>
                        <option>Стресс-ЭхоКТ</option>
                        <option>Коронарография</option>
                    </select>
                </div>
                <div className={scss.field}>
                    <label>Регистратор</label>
                    <select className={scss.select} value={form.registrar} onChange={set('registrar')}>
                        <option>Артем Исанов</option>
                        <option>Светлана Попова</option>
                    </select>
                </div>
                <div className={scss.field}>
                    <label>Статус пациента</label>
                    <div className={scss.statusGroup}>
                        {statuses.map(s => (
                            <button
                                key={s}
                                type="button"
                                className={`${scss.statusBtn} ${form.status === s ? scss.active : ''}`}
                                onClick={() => setForm(prev => ({ ...prev, status: s }))}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Services list + time */}
            <div className={scss.bottomRow}>
                <div className={scss.servicesBlock}>
                    {services.map(s => (
                        <div
                            key={s.name}
                            className={`${scss.serviceItem} ${form.selectedService === s.name ? scss.selected : ''}`}
                            onClick={() => setForm(prev => ({ ...prev, selectedService: s.name }))}
                        >
                            <span>{s.name}</span>
                            <span className={scss.svcPrice}>{s.price}</span>
                        </div>
                    ))}
                </div>
                <div className={scss.field}>
                    <label>Укажите время</label>
                    <input className={scss.input} value={form.time} onChange={set('time')} />
                </div>
            </div>

            <div className={scss.footer}>
                <button className={scss.btnSecondary} onClick={onBack}>Назад</button>
                <button className={scss.btnPrimary} onClick={() => onNext(form)}>Далее</button>
            </div>
        </>
    );
};

/* ══════════════════════════════════
   STEP 2 — PAYMENT
══════════════════════════════════ */
interface Step2Props {
    data: IFormData;
    onBack: () => void;
}

const Step2: FC<Step2Props> = ({ data, onBack }) => {
    const [payMethod, setPayMethod] = useState<'cash' | 'card'>('cash');
    const [amount, setAmount] = useState('3 400 с');
    const selectedPrice = services.find(s => s.name === data.selectedService)?.price ?? '0 с';
    const change = parseFloat(amount.replace(/\D/g, '')) - parseFloat(selectedPrice.replace(/\D/g, ''));

    return (
        <>
            <div className={scss.paymentCard}>
                <div className={scss.paymentRow}>
                    <span className={scss.payLabel}>Пациент</span>
                    <span className={scss.payValue}>{data.fio}</span>
                </div>
                <div className={scss.paymentRow}>
                    <span className={scss.payLabel}>Врач</span>
                    <span className={scss.payValue}>{data.doctor}</span>
                </div>
                <div className={scss.paymentRow}>
                    <span className={scss.payLabel}>Услуга</span>
                    <span className={scss.payValue}>{data.selectedService}</span>
                </div>
                <hr className={scss.divider} />
                <div className={scss.totalAmount}>К оплате: {selectedPrice}</div>
                <div className={scss.change}>Сдача: {change > 0 ? `${change.toLocaleString()} с` : '0,00 с'}</div>

                <p className={scss.payMethodLabel}>Выберите способ оплаты:</p>
                <div className={scss.radioGroup}>
                    <label className={scss.radioBtn}>
                        <input type="radio" checked={payMethod === 'cash'} onChange={() => setPayMethod('cash')} />
                        Наличные
                    </label>
                    <label className={scss.radioBtn}>
                        <input type="radio" checked={payMethod === 'card'} onChange={() => setPayMethod('card')} />
                        Безналичные (карта)
                    </label>
                </div>

                {payMethod === 'cash' && (
                    <div className={scss.field}>
                        <label>Наличными</label>
                        <input
                            className={scss.input}
                            value={amount}
                            onChange={e => setAmount(e.target.value)}
                            style={{ maxWidth: 200 }}
                        />
                    </div>
                )}
            </div>

            <div className={scss.footer}>
                <button className={scss.btnSecondary} onClick={onBack}>Назад</button>
                <button className={scss.btnPrimary}>Принять оплату</button>
            </div>
        </>
    );
};

/* ══════════════════════════════════
   MAIN
══════════════════════════════════ */
interface Props {
    onClose?: () => void;
    isPage?: boolean;
}

const AddPatient: FC<Props> = () => {
    const router = useRouter();
    const [step, setStep] = useState<1 | 2>(1);
    const [formData, setFormData] = useState<IFormData | null>(null);

    const goBack = () => router.back();

    return (
        <section className={scss.AddPatient}>
            <div className="container">
                <div className={scss.content}>

                    {/* Header */}
                    <div className={scss.header}>
                        <button className={scss.backLink} onClick={step === 1 ? goBack : () => setStep(1)}>
                            <BackIcon /> Записи клиентов
                        </button>
                        <h2 className={scss.pageTitle}>Добавить пациента</h2>
                        <div className={scss.spacer} />
                    </div>

                    {step === 1 && (
                        <Step1
                            onNext={(data) => { setFormData(data); setStep(2); }}
                            onBack={goBack}
                        />
                    )}

                    {step === 2 && formData && (
                        <Step2
                            data={formData}
                            onBack={() => setStep(1)}
                        />
                    )}

                </div>
            </div>
        </section>
    );
};

export default AddPatient;