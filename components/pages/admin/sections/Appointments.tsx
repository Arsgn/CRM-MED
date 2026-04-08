"use client";
import { FC, useState, useRef, useEffect } from "react";
import scss from "./Appointments.module.scss";
import { useGetAppointments } from "@/api/appointments";

const SearchIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const statusLabel: Record<string, { label: string; color: string }> = {
  WAITING: { label: "Живая очередь", color: "#f59e0b" },
  SCHEDULED: { label: "Предзапись", color: "#3b82f6" },
  CANCELLED: { label: "Отменена", color: "#ef4444" },
};

export const Appointments: FC = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");

  const { data, isLoading, isError } = useGetAppointments();
  const appointments = data?.data ?? [];

  const filtered = appointments.filter((a) => {
    const matchSearch =
      a.patient.fullName.toLowerCase().includes(search.toLowerCase()) ||
      a.doctor.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "ALL" || a.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const formatDate = (dateStr: string, timeStart: string) => {
    const date = new Date(dateStr);
    return (
      date.toLocaleDateString("ru-RU", { month: "long", day: "numeric" }) +
      ", " +
      timeStart
    );
  };

  if (isLoading) return <div>Загрузка...</div>;
  if (isError) return <div>Ошибка загрузки</div>;

  return (
    <section className={scss.Appointments}>
      <div className="container">
        <div className={scss.content}>
          <div className={scss.header}>
            <h2 className={scss.pageTitle}>Записи врачей</h2>
          </div>

          <div className={scss.filters}>
            <div className={scss.searchBox}>
              <SearchIcon />
              <input
                placeholder="Поиск пациента или врача"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select
              className={scss.select}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="ALL">Все статусы</option>
              <option value="WAITING">Живая очередь</option>
              <option value="SCHEDULED">Предзапись</option>
              <option value="CANCELLED">Отменена</option>
            </select>
          </div>

          <div className={scss.tableWrap}>
            <table className={scss.table}>
              <thead className={scss.thead}>
                <tr>
                  <th>Дата и время</th>
                  <th>Пациент</th>
                  <th>Врач</th>
                  <th>Услуга</th>
                  <th>Статус</th>
                  <th>Сумма</th>
                </tr>
              </thead>
              <tbody className={scss.tbody}>
                {filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      style={{ textAlign: "center", padding: "20px" }}
                    >
                      Записей не найдено
                    </td>
                  </tr>
                ) : (
                  filtered.map((a) => (
                    <tr key={a.id}>
                      <td>{formatDate(a.date, a.timeStart)}</td>
                      <td>{a.patient.fullName}</td>
                      <td>{a.doctor.name}</td>
                      <td>
                        {a.appointmentServices?.[0]?.service?.name ?? "—"}
                      </td>
                      <td>
                        <span
                          className={`${scss.statusBadge} ${
                            a.status === "WAITING"
                              ? scss.waiting
                              : a.status === "SCHEDULED"
                                ? scss.scheduled
                                : scss.cancelled
                          }`}
                        >
                          {statusLabel[a.status]?.label ?? a.status}
                        </span>
                      </td>
                      <td>
                        {a.payment
                          ? `${a.payment.amount.toLocaleString("ru")} с`
                          : "—"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Appointments;
