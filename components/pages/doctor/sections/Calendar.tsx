'use client'
import { FC, useState, useRef, useEffect } from 'react';
import scss from './Calendar.module.scss';

interface Appointment {
    id: number;
    title: string;
    time: string;
    doctor: string;
    role: string;
    color: 'green' | 'blue' | 'pink' | 'orange';
    day: number; // 0=Mon ... 6=Sun
    startSlot: number; // index in TIME_SLOTS
    avatar?: string;
}

const DAYS = [
    { num: 15, label: 'Понедельник' },
    { num: 16, label: 'Вторник' },
    { num: 17, label: 'Среда' },
    { num: 18, label: 'Четверг' },
    { num: 19, label: 'Пятница' },
    { num: 20, label: 'Суббота' },
    { num: 21, label: 'Воскресенье' },
];

// Slots: every 5 minutes from 08:00 to 10:00 (24 slots visible)
const TIME_SLOTS: string[] = [];
for (let h = 8; h <= 10; h++) {
    for (let m = 0; m < 60; m += 5) {
        if (h === 10 && m > 0) break;
        TIME_SLOTS.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`);
    }
}

// Show label only at :00, :15, :30, :45
const LABEL_MINUTES = [0, 15, 30, 45];

const APPOINTMENTS: Appointment[] = [
    { id: 1,  title: 'Терапия "FLY"', time: '08:00 – 09:00', doctor: 'Елена Ивановна', role: 'Психолог-терапевт', color: 'green',  day: 0, startSlot: 0  },
    { id: 2,  title: 'Терапия "FLY"', time: '08:00 – 09:00', doctor: 'Елена Ивановна', role: 'Психолог-терапевт', color: 'blue',   day: 2, startSlot: 0  },
    { id: 3,  title: 'Терапия "FLY"', time: '08:00 – 09:00', doctor: 'Елена Ивановна', role: 'Психолог-терапевт', color: 'pink',   day: 5, startSlot: 0  },
    { id: 4,  title: 'Терапия "FLY"', time: '08:00 – 09:00', doctor: 'Елена Ивановна', role: 'Психолог-терапевт', color: 'blue',   day: 1, startSlot: 8  },
    { id: 5,  title: 'Терапия "FLY"', time: '08:00 – 09:00', doctor: 'Елена Ивановна', role: 'Психолог-терапевт', color: 'orange', day: 4, startSlot: 8  },
    { id: 6,  title: 'Терапия "FLY"', time: '08:00 – 09:00', doctor: 'Елена Ивановна', role: 'Психолог-терапевт', color: 'green',  day: 0, startSlot: 12 },
    { id: 7,  title: 'Терапия "FLY"', time: '08:00 – 09:00', doctor: 'Елена Ивановна', role: 'Психолог-терапевт', color: 'green',  day: 2, startSlot: 12 },
    { id: 8,  title: 'Терапия "FLY"', time: '08:00 – 09:00', doctor: 'Елена Ивановна', role: 'Психолог-терапевт', color: 'pink',   day: 5, startSlot: 12 },
];

const SLOT_HEIGHT = 20; // px per 5-min slot
const HOUR_SLOTS = 12;  // 12 × 5 min = 60 min

const Calendar: FC = () => {
    const [contextMenu, setContextMenu] = useState<{ x: number; y: number; id: number } | null>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const close = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setContextMenu(null);
            }
        };
        document.addEventListener('mousedown', close);
        return () => document.removeEventListener('mousedown', close);
    }, []);

    const handleCardClick = (e: React.MouseEvent, id: number) => {
        e.stopPropagation();
        setContextMenu({ x: e.clientX, y: e.clientY, id });
    };

    return (
        <section className={scss.Calendar}>
            <div className={scss.header}>
                <span className={scss.title}>Февраль – 15.2025</span>
                <div className={scss.navButtons}>
                    <button className={scss.navBtn}>&#8249;</button>
                    <button className={scss.navBtn}>&#8250;</button>
                </div>
            </div>

            <div className={scss.grid}>
                {/* Top-left corner */}
                <div className={scss.cornerCell} />

                {/* Day headers */}
                {DAYS.map((d) => (
                    <div key={d.num} className={scss.dayHeader}>
                        <span className={scss.dayNum}>{d.num}</span>
                        <span className={scss.dayLabel}>{d.label}</span>
                    </div>
                ))}

                {/* Time rows */}
                {TIME_SLOTS.map((slot, si) => {
                    const [hStr, mStr] = slot.split(':');
                    const m = parseInt(mStr, 10);
                    const showLabel = LABEL_MINUTES.includes(m);

                    return (
                        <div key={slot} className={scss.row}>
                            {/* Time label cell */}
                            <div className={`${scss.timeCell} ${showLabel ? scss.timeCellBold : ''}`}>
                                {showLabel ? slot : ''}
                            </div>

                            {/* Day cells */}
                            {DAYS.map((_, di) => {
                                const app = APPOINTMENTS.find(
                                    (a) => a.day === di && a.startSlot === si
                                );
                                return (
                                    <div
                                        key={di}
                                        className={`${scss.cell} ${showLabel ? scss.cellBorder : ''}`}
                                    >
                                        {app && (
                                            <div
                                                className={`${scss.card} ${scss[`card_${app.color}`]}`}
                                                style={{ height: `${HOUR_SLOTS * SLOT_HEIGHT}px` }}
                                                onClick={(e) => handleCardClick(e, app.id)}
                                            >
                                                <div className={scss.cardTitle}>{app.title}</div>
                                                <div className={scss.cardTime}>{app.time}</div>
                                                <div className={scss.cardDoctor}>
                                                    <div className={scss.avatar}>
                                                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                                                            <circle cx="14" cy="14" r="14" fill="#CBD5E0"/>
                                                            <circle cx="14" cy="11" r="5" fill="#718096"/>
                                                            <path d="M4 26c0-5.523 4.477-10 10-10s10 4.477 10 10" fill="#718096"/>
                                                        </svg>
                                                    </div>
                                                    <div>
                                                        <div className={scss.doctorName}>{app.doctor}</div>
                                                        <div className={scss.doctorRole}>{app.role}</div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    );
                })}
            </div>

            {/* Context menu */}
            {contextMenu && (
                <div
                    ref={menuRef}
                    className={scss.contextMenu}
                    style={{ top: contextMenu.y, left: contextMenu.x }}
                >
                    <button className={scss.menuItem}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                        Редактировать
                    </button>
                    <button className={`${scss.menuItem} ${scss.menuItemDanger}`}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="3 6 5 6 21 6"/>
                            <path d="M19 6l-1 14H6L5 6"/>
                            <path d="M10 11v6M14 11v6"/>
                            <path d="M9 6V4h6v2"/>
                        </svg>
                        Удалить пациента
                    </button>
                </div>
            )}
        </section>
    );
};

export default Calendar;