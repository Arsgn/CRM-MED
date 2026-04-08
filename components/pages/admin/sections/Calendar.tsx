'use client';
import { FC, useState } from 'react';
import scss from './Calendar.module.scss';
import { useGetAppointments } from '@/api/appointments';

/* ── Icons ── */
const ChevronLeft = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);
const ChevronRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);
const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);
const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
    <path d="M10 11v6M14 11v6M9 6V4h6v2"/>
  </svg>
);

const DAYS_RU = ['Воскресенье','Понедельник','Вторник','Среда','Четверг','Пятница','Суббота'];
const MONTHS_RU = ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];

/* цвета карточек по статусу */
const STATUS_COLORS: Record<string, string> = {
  WAITING:   'green',
  SCHEDULED: 'blue',
  CANCELLED: 'red',
};

/* часы в колонке */
const HOURS = Array.from({ length: 13 }, (_, i) => i + 8); // 08:00 — 20:00

/* получить начало недели (понедельник) */
const getWeekStart = (date: Date) => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
};

/* 7 дней недели от старта */
const getWeekDays = (start: Date) =>
  Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });

/* топ-позиция карточки внутри слота */
const timeToTop = (timeStr: string) => {
  const [h, m] = timeStr.split(':').map(Number);
  return ((h - 8) * 60 + m) * (56 / 60); // 56px = высота строки часа
};

const timeToHeight = (start: string, end: string) => {
  const [sh, sm] = start.split(':').map(Number);
  const [eh, em] = end.split(':').map(Number);
  const mins = (eh * 60 + em) - (sh * 60 + sm);
  return Math.max(mins * (56 / 60), 44);
};

const isSameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

export const Calendar: FC = () => {
  const { data } = useGetAppointments();
  const appointments = data?.data ?? [];

  const [weekStart, setWeekStart] = useState(() => getWeekStart(new Date()));
  const [openMenu, setOpenMenu] = useState<number | null>(null);

  const weekDays = getWeekDays(weekStart);

  const prevWeek = () => {
    const d = new Date(weekStart);
    d.setDate(d.getDate() - 7);
    setWeekStart(d);
  };

  const nextWeek = () => {
    const d = new Date(weekStart);
    d.setDate(d.getDate() + 7);
    setWeekStart(d);
  };

  const weekEnd = weekDays[6];
  const title = `${MONTHS_RU[weekStart.getMonth()]} — ${weekStart.getDate()}.${String(weekStart.getFullYear()).slice(2)}`;

  return (
    <section className={scss.Calendar}>
      <div className="container">
        <div className={scss.content}>

          {/* Header */}
          <div className={scss.header}>
            <h2 className={scss.title}>{title}</h2>
            <div className={scss.nav}>
              <button className={scss.navBtn} onClick={prevWeek}><ChevronLeft /></button>
              <button className={scss.navBtn} onClick={nextWeek}><ChevronRight /></button>
            </div>
          </div>

          {/* Grid */}
          <div className={scss.gridWrap} onClick={() => setOpenMenu(null)}>
            <div className={scss.grid}>

              {/* Time column */}
              <div className={scss.timeCol}>
                <div className={scss.dayHeader} /> {/* пустой хедер */}
                {HOURS.map(h => (
                  <div key={h} className={scss.timeCell}>
                    {String(h).padStart(2, '0')}:00
                  </div>
                ))}
              </div>

              {/* Day columns */}
              {weekDays.map((day, di) => {
                const dayApps = appointments.filter(a =>
                  isSameDay(new Date(a.date), day)
                );

                return (
                  <div key={di} className={scss.dayCol}>
                    {/* Day header */}
                    <div className={scss.dayHeader}>
                      <span className={scss.dayNum}>{day.getDate()}</span>
                      <span className={scss.dayName}>{DAYS_RU[day.getDay()]}</span>
                    </div>

                    {/* Hour rows */}
                    <div className={scss.dayBody}>
                      {HOURS.map(h => (
                        <div key={h} className={scss.hourRow} />
                      ))}

                      {/* Appointment cards */}
                      {dayApps.map(a => {
                        const color = STATUS_COLORS[a.status] ?? 'blue';
                        const top    = timeToTop(a.timeStart);
                        const height = timeToHeight(a.timeStart, a.timeEnd);

                        return (
                          <div
                            key={a.id}
                            className={`${scss.apptCard} ${scss[color]}`}
                            style={{ top: `${top + 40}px`, height: `${height}px` }}
                            onClick={e => { e.stopPropagation(); setOpenMenu(a.id); }}
                          >
                            <div className={scss.apptTitle}>
                              {a.patient.fullName}
                            </div>
                            <div className={scss.apptTime}>
                              {a.timeStart} — {a.timeEnd}
                            </div>
                            <div className={scss.apptDoctor}>
                              <div className={scss.avatar}>
                                {a.doctor.name?.[0] ?? '?'}
                              </div>
                              <div>
                                <div className={scss.doctorName}>{a.doctor.name}</div>
                                <div className={scss.doctorSpec}>
                                  {a.appointmentServices[0]?.service?.name ?? '—'}
                                </div>
                              </div>
                            </div>

                            {/* Dropdown menu */}
                            {openMenu === a.id && (
                              <div className={scss.dropdown} onClick={e => e.stopPropagation()}>
                                <button className={scss.dropItem}>
                                  <EditIcon /> Редактировать
                                </button>
                                <button className={`${scss.dropItem} ${scss.danger}`}>
                                  <TrashIcon /> Удалить пациента
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Calendar;