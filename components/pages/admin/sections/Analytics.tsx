'use client';
import { FC, useState } from 'react';
import scss from './Analytics.module.scss';
import { useGetDoctors } from '@/api/doctors';
import { useGetAppointments } from '@/api/appointments';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';

const GrowthIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
    <polyline points="17 6 23 6 23 12"/>
  </svg>
);
const DropIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/>
    <polyline points="17 18 23 18 23 12"/>
  </svg>
);
const DoctorsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

/* ── Утилита: группировка записей по дате ── */
const groupByDay = (appointments: any[]) => {
  const map: Record<string, { all: number; cancelled: number }> = {};
  appointments.forEach(a => {
    const day = new Date(a.date).toLocaleDateString('ru', { day: '2-digit', month: 'short' });
    if (!map[day]) map[day] = { all: 0, cancelled: 0 };
    map[day].all++;
    if (a.status === 'CANCELLED') map[day].cancelled++;
  });
  return Object.entries(map)
    .slice(-7)
    .map(([date, v]) => ({ date, all: v.all, cancelled: v.cancelled }));
};

export const Analytics: FC = () => {
  const { data: doctorsData } = useGetDoctors();
  const { data: appointmentsData } = useGetAppointments();

  const [growthPeriod,  setGrowthPeriod]  = useState('ежемесячно');
  const [dropPeriod,    setDropPeriod]    = useState('ежемесячно');
  const [chartPeriod,   setChartPeriod]   = useState('еженедельно');

  const doctors      = doctorsData?.data ?? [];
  const appointments = appointmentsData?.data ?? [];

  const totalDoctors = doctors.length;
  const chartData    = groupByDay(appointments);
  const totalWeek    = chartData.reduce((s, d) => s + d.all, 0);

  /* первичные vs повторные — упрощённо через статус */
  const scheduled  = appointments.filter(a => a.status !== 'CANCELLED').length || 1;
  const cancelled  = appointments.filter(a => a.status === 'CANCELLED').length;
  const primaryPct = Math.round((scheduled / (appointments.length || 1)) * 100);
  const repeatPct  = 100 - primaryPct;

  /* рост/падение — сравниваем первую и вторую половины периода */
  const half    = Math.floor(chartData.length / 2);
  const first   = chartData.slice(0, half).reduce((s, d) => s + d.all, 0) || 1;
  const second  = chartData.slice(half).reduce((s, d) => s + d.all, 0);
  const growth  = Math.round(((second - first) / first) * 100);

  return (
    <section className={scss.Analytics}>
      <div className="container">
        <div className={scss.content}>

          {/* ── Stat cards ── */}
          <div className={scss.cards}>

            <div className={scss.card}>
              <div className={`${scss.icon} ${scss.green}`}><GrowthIcon /></div>
              <div className={scss.cardBody}>
                <span className={scss.cardLabel}>Рост</span>
                <span className={scss.cardValue}>{growth > 0 ? `${growth}%` : '—'}</span>
              </div>
              <select className={scss.periodSelect} value={growthPeriod} onChange={e => setGrowthPeriod(e.target.value)}>
                <option>ежемесячно</option>
                <option>еженедельно</option>
              </select>
            </div>

            <div className={scss.card}>
              <div className={`${scss.icon} ${scss.red}`}><DropIcon /></div>
              <div className={scss.cardBody}>
                <span className={scss.cardLabel}>Падения</span>
                <span className={`${scss.cardValue} ${scss.danger}`}>
                  {cancelled > 0 ? `-${Math.round((cancelled / (appointments.length || 1)) * 100)}%` : '0%'}
                </span>
              </div>
              <select className={scss.periodSelect} value={dropPeriod} onChange={e => setDropPeriod(e.target.value)}>
                <option>ежемесячно</option>
                <option>еженедельно</option>
              </select>
            </div>

            <div className={scss.card}>
              <div className={`${scss.icon} ${scss.purple}`}><DoctorsIcon /></div>
              <div className={scss.cardBody}>
                <span className={scss.cardLabel}>Врачей</span>
                <span className={scss.cardValue}>{totalDoctors}</span>
              </div>
            </div>

          </div>

          {/* ── Chart section ── */}
          <div className={scss.chartSection}>
            <div className={scss.chartHeader}>
              <div className={scss.chartLeft}>
                <h3 className={scss.chartTitle}>Статистика записи на прием</h3>
                <span className={scss.chartPeriodLabel}>За Неделю</span>
                <div className={scss.chartTotal}>
                  {totalWeek.toLocaleString('ru')}
                  <span className={scss.chartTotalSub}> клиентов</span>
                </div>
                <div className={scss.badges}>
                  <div className={scss.badge}>{primaryPct}% первичные пациенты</div>
                  <div className={scss.badge}>{repeatPct}% повторные пациенты</div>
                </div>
              </div>
              <select className={scss.periodSelect} value={chartPeriod} onChange={e => setChartPeriod(e.target.value)}>
                <option>еженедельно</option>
                <option>ежемесячно</option>
              </select>
            </div>

            {/* Legend */}
            <div className={scss.legend}>
              <span className={scss.legendItem}>
                <span className={`${scss.dot} ${scss.purple}`} />
                Все записи
              </span>
              <span className={scss.legendItem}>
                <span className={`${scss.dot} ${scss.amber}`} />
                Отменённые записи
              </span>
            </div>

            {/* Chart */}
            <div className={scss.chartWrap}>
              <ResponsiveContainer width="100%" height={240}>
                <LineChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => v >= 1000 ? `${v / 1000}K` : v} />
                  <Tooltip
                    contentStyle={{ borderRadius: 10, border: '0.5px solid #e2e8f0', fontSize: 13 }}
                    labelStyle={{ fontWeight: 600, color: '#1e293b' }}
                  />
                  <Line type="monotone" dataKey="all" name="Все записи" stroke="#7F77DD" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
                  <Line type="monotone" dataKey="cancelled" name="Отменённые" stroke="#EF9F27" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Analytics;