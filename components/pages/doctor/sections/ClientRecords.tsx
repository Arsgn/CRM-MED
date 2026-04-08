"use client";
import { FC, useState, useRef, useEffect } from "react";
import scss from "./ClientRecords.module.scss";
import { useRouter } from "next/navigation";
import {
  useGetAppointments,
  useDeleteAppointment,
  useUpdateAppointment,
} from "@/api/appointments";

/* ── Tabs ── */
const tabs = [
  "Все",
  "Кардиология",
  "Терапия",
  "Неврология",
  "УЗИ",
  "Рентген и КТ",
  "Велоэргометрия (ВЭМ)",
  "Допплерография сосудов",
];

const modalTabs = [
  "Запись на приём",
  "История записей",
  "История приёмов",
  "Оплата",
  "Данные пациента",
];

/* ── Icons ── */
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
const PlusIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);
const EditIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);
const TrashIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M9 6V4h6v2" />
  </svg>
);

/* ── Status config ── */
const STATUS_LABEL: Record<string, { label: string; cls: string }> = {
  WAITING: { label: "Живая очередь", cls: scss.waiting },
  SCHEDULED: { label: "Предзапись", cls: scss.scheduled },
  CANCELLED: { label: "Отменена", cls: scss.cancelled },
};

/* ══════════════════════════════════
   PatientModal
══════════════════════════════════ */
const PatientModal: FC<{
  appointment: any;
  onClose: () => void;
  onUpdate: (id: number, data: any) => void;
}> = ({ appointment: a, onClose, onUpdate }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [status, setStatus] = useState<string>(a.status);
  const [timeStart, setTimeStart] = useState(a.timeStart);
  const [timeEnd, setTimeEnd] = useState(a.timeEnd);
  const [doctor, setDoctor] = useState(a.doctor.name);
  const [department, setDepartment] = useState(
    a.appointmentServices?.[0]?.service?.category?.name ?? "",
  );
  const [service, setService] = useState(
    a.appointmentServices?.[0]?.service?.name ?? "",
  );
  const [cabinet, setCabinet] = useState(a.doctor.doctorProfile?.cabinet ?? "");

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", h);
    return () => document.removeEventListener("keydown", h);
  }, [onClose]);

  const STATUS_LABEL: Record<string, { label: string; cls: string }> = {
    WAITING: { label: "Живая очередь", cls: scss.waiting },
    SCHEDULED: { label: "Предзапись", cls: scss.scheduled },
    CANCELLED: { label: "Отменена", cls: scss.cancelled },
  };

  return (
    <div className={scss.overlay} onClick={onClose}>
      <div className={scss.modal} onClick={(e) => e.stopPropagation()}>
        {/* Close */}
        <button className={scss.closeBtn} onClick={onClose}>
          ✕
        </button>

        {/* Title */}
        <h3 className={scss.modalTitle}>Информация о пациенте</h3>
        <p className={scss.patientName}>{a.patient.fullName}</p>

        {/* Tabs */}
        <div className={scss.modalTabs}>
          {modalTabs.map((t, i) => (
            <button
              key={t}
              className={`${scss.modalTab} ${activeTab === i ? scss.activeModalTab : ""}`}
              onClick={() => {
                setActiveTab(i);
                setIsEditing(false);
              }}
            >
              {t}
            </button>
          ))}
        </div>

        <div className={scss.modalBody}>
          {/* ══ Запись на приём ══ */}
          {activeTab === 0 && (
            <>
              <div className={scss.appointmentGrid}>
                {/* Врач */}
                <div className={scss.fieldBox}>
                  <label>Врач</label>
                  {isEditing ? (
                    <input
                      className={scss.editInput}
                      value={doctor}
                      onChange={(e) => setDoctor(e.target.value)}
                    />
                  ) : (
                    <div className={scss.selectValue}>{doctor}</div>
                  )}
                </div>

                {/* Отделение */}
                <div className={scss.fieldBox}>
                  <label>Отделение</label>
                  {isEditing ? (
                    <input
                      className={scss.editInput}
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                    />
                  ) : (
                    <div className={scss.selectValue}>{department}</div>
                  )}
                </div>

                <div className={scss.fieldBox}>
                  <label>Кабинет</label>

                  {isEditing ? (
                    <input
                      className={scss.editInput}
                      value={cabinet}
                      onChange={(e) => setCabinet(e.target.value)}
                    />
                  ) : (
                    <div className={scss.fieldValue}>
                      {cabinet ? `${cabinet} кабинет` : "—"}
                    </div>
                  )}
                </div>

                {/* Услуга врача */}
                <div className={scss.fieldBox}>
                  <label>Услуга врача</label>
                  {isEditing ? (
                    <input
                      className={scss.editInput}
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                    />
                  ) : (
                    <div className={scss.selectValue}>{service}</div>
                  )}
                </div>

                {/* Время начала */}
                <div className={scss.fieldBox}>
                  <label>Время начала</label>
                  {isEditing ? (
                    <input
                      className={scss.editInput}
                      value={timeStart}
                      onChange={(e) => setTimeStart(e.target.value)}
                      placeholder="08:00"
                    />
                  ) : (
                    <div className={scss.fieldValue}>{timeStart}</div>
                  )}
                </div>

                {/* Время конца */}
                <div className={scss.fieldBox}>
                  <label>Время конца</label>
                  {isEditing ? (
                    <input
                      className={scss.editInput}
                      value={timeEnd}
                      onChange={(e) => setTimeEnd(e.target.value)}
                      placeholder="09:00"
                    />
                  ) : (
                    <div className={scss.fieldValue}>{timeEnd}</div>
                  )}
                </div>
                <div className={scss.statusRow}>
                  <div className={scss.fieldBox}>
                    <label>Статус пациента</label>

                    {isEditing ? (
                      <select
                        className={scss.editSelect}
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                      >
                        <option value="WAITING">Живая очередь</option>
                        <option value="SCHEDULED">Предзапись</option>
                        <option value="CANCELLED">Отменена</option>
                      </select>
                    ) : (
                      <div className={scss.fieldValue}>
                        <span
                          className={`${scss.badge} ${STATUS_LABEL[status]?.cls}`}
                        >
                          {STATUS_LABEL[status]?.label ?? status}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className={scss.actionBtns}>
                    {!isEditing ? (
                      <button
                        className={scss.saveBtn}
                        onClick={() => setIsEditing(true)}
                      >
                        ✏️ Изменить
                      </button>
                    ) : (
                      <>
                        <button
                          className={scss.saveBtn}
                          onClick={() => {
                            onUpdate(a.id, {
                              status,
                              timeStart,
                              timeEnd,
                              doctor,
                              department,
                              service,
                              cabinet,
                            });
                            setIsEditing(false);
                          }}
                        >
                          Сохранить
                        </button>

                        <button
                          className={scss.cancelBtn}
                          onClick={() => {
                            setIsEditing(false);

                            // откат данных
                            setStatus(a.status);
                            setTimeStart(a.timeStart);
                            setTimeEnd(a.timeEnd);
                            setDoctor(a.doctor.name);
                            setDepartment(
                              a.appointmentServices?.[0]?.service?.category
                                ?.name ?? "",
                            );
                            setService(
                              a.appointmentServices?.[0]?.service?.name ?? "",
                            );
                            setCabinet(a.doctor.doctorProfile?.cabinet ?? "");
                          }}
                        >
                          Отмена
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ══ История записей ══ */}
          {activeTab === 1 && (
            <div className={scss.historyList}>
              <div className={scss.historyItem}>
                <span className={scss.historyDot} />
                <span>
                  Специалист: <b>{a.doctor.name}</b>
                </span>
                <span>
                  Услуга:{" "}
                  <b>{a.appointmentServices?.[0]?.service?.name ?? "—"}</b>
                </span>
                <span>
                  Дата: <b>{new Date(a.date).toLocaleDateString("ru-RU")}</b>
                </span>
                <span
                  className={`${scss.badge} ${STATUS_LABEL[a.status]?.cls}`}
                >
                  {STATUS_LABEL[a.status]?.label ?? a.status}
                </span>
              </div>
            </div>
          )}

          {/* ══ История приёмов ══ */}
          {activeTab === 2 && (
            <div className={scss.historyList}>
              <div className={scss.historyItem}>
                <span className={scss.historyDot} />
                <span>
                  Специалист: <b>{a.doctor.name}</b>
                </span>
                <span>
                  Услуга:{" "}
                  <b>{a.appointmentServices?.[0]?.service?.name ?? "—"}</b>
                </span>
                <span>
                  Дата: <b>{new Date(a.date).toLocaleDateString("ru-RU")}</b>
                </span>
                <span
                  className={`${scss.badge} ${STATUS_LABEL[a.status]?.cls}`}
                >
                  {STATUS_LABEL[a.status]?.label ?? a.status}
                </span>
              </div>
            </div>
          )}

          {/* ══ Оплата ══ */}
          {activeTab === 3 && (
            <>
              <div className={scss.paymentList}>
                <div className={scss.paymentItem}>
                  <span className={scss.historyDot} />
                  <span>
                    Специалист: <b>{a.doctor.name}</b>
                  </span>
                  <span>
                    Услуга:{" "}
                    <b>{a.appointmentServices?.[0]?.service?.name ?? "—"}</b>
                  </span>
                  <span>
                    Тип:{" "}
                    <b>
                      {a.payment?.method === "CASH"
                        ? "Наличные"
                        : "Безналичные"}
                    </b>
                  </span>
                  <span>
                    Сумма:{" "}
                    <b>{a.payment?.amount?.toLocaleString("ru") ?? "—"} с</b>
                  </span>
                </div>
              </div>
              {a.payment && (
                <div className={scss.totalBlock}>
                  <span className={scss.totalMain}>
                    Общая сумма: {a.payment.amount.toLocaleString("ru")} с
                  </span>
                  <span className={scss.totalSub}>
                    Наличные:{" "}
                    {a.payment.method === "CASH"
                      ? a.payment.amount.toLocaleString("ru")
                      : 0}{" "}
                    с{"\n"}
                    Безналичные:{" "}
                    {a.payment.method === "CARD"
                      ? a.payment.amount.toLocaleString("ru")
                      : 0}{" "}
                    с
                  </span>
                </div>
              )}
            </>
          )}

          {/* ══ Данные пациента ══ */}
          {activeTab === 4 && (
            <div className={scss.patientCard}>
              <div className={scss.patientRow}>
                <span className={scss.patientLabel}>ФИО</span>
                <span className={scss.patientValue}>{a.patient.fullName}</span>
              </div>
              <div className={scss.patientRow}>
                <span className={scss.patientLabel}>Телефон номер</span>
                <span className={scss.patientValue}>
                  {a.patient.phone ?? "—"}
                </span>
              </div>
              <div className={scss.patientRow}>
                <span className={scss.patientLabel}>Пол</span>
                <span className={scss.patientValue}>
                  {a.patient.gender ?? "—"}
                </span>
              </div>
              <div className={scss.patientRow}>
                <span className={scss.patientLabel}>Дата рождения</span>
                <span className={scss.patientValue}>
                  {a.patient.birthDate
                    ? new Date(a.patient.birthDate).toLocaleDateString("ru-RU")
                    : "—"}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ══════════════════════════════════
   ActionsMenu
══════════════════════════════════ */
const ActionsMenu: FC<{ onEdit: () => void; onDelete: () => void }> = ({
  onEdit,
  onDelete,
}) => {
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        setConfirm(false);
      }
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  return (
    <div className={scss.actionsCell} ref={ref}>
      <button
        className={`${scss.menuBtn} ${open ? scss.active : ""}`}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((p) => !p);
          setConfirm(false);
        }}
      >
        •••
      </button>

      {open && !confirm && (
        <div className={scss.dropdown}>
          <button
            className={scss.dropItem}
            onClick={() => {
              onEdit();
              setOpen(false);
            }}
          >
            <EditIcon /> Редактировать
          </button>
          <button
            className={`${scss.dropItem} ${scss.danger}`}
            onClick={(e) => {
              e.stopPropagation();
              setConfirm(true);
            }}
          >
            <TrashIcon /> Удалить пациента
          </button>
        </div>
      )}

      {open && confirm && (
        <div className={scss.dropdown}>
          <p className={scss.confirmText}>Вы уверены?</p>
          <div className={scss.confirmBtns}>
            <button
              className={`${scss.dropItem} ${scss.danger}`}
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
                setOpen(false);
                setConfirm(false);
              }}
            >
              Да, удалить
            </button>
            <button
              className={scss.dropItem}
              onClick={(e) => {
                e.stopPropagation();
                setConfirm(false);
              }}
            >
              Отмена
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/* ══════════════════════════════════
   ClientRecords — main
══════════════════════════════════ */
const ClientRecords: FC = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(0);
  const [search, setSearch] = useState("");
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);

  const { data, isLoading, isError } = useGetAppointments();
  const { mutate: deleteAppointment } = useDeleteAppointment();
  const { mutate: updateAppointment } = useUpdateAppointment();

  const appointments = data?.data ?? [];

  const filtered = appointments.filter((a) => {
    const matchSearch =
      a.patient.fullName.toLowerCase().includes(search.toLowerCase()) ||
      a.doctor.name.toLowerCase().includes(search.toLowerCase());

    const activeCategory = tabs[activeTab];
    const categoryName =
      a.appointmentServices?.[0]?.service?.category?.name ?? "";
    const matchCategory =
      activeCategory === "Все" || categoryName === activeCategory;

    return matchSearch && matchCategory;
  });

  const formatDate = (dateStr: string, timeStart: string) => {
    const date = new Date(dateStr);
    return (
      date.toLocaleDateString("ru-RU", { month: "long", day: "numeric" }) +
      ", " +
      timeStart
    );
  };

  if (isLoading) return <div className={scss.loading}>Загрузка...</div>;
  if (isError) return <div className={scss.error}>Ошибка загрузки</div>;

  return (
    <section className={scss.ClientRecords}>
      <div className="container">
        <div className={scss.content}>
          {/* Header */}
          <div className={scss.header}>
            <h2 className={scss.pageTitle}>Все записи клиентов</h2>
            <button
              className={scss.addBtn}
              onClick={() => router.push("/doctor/patients/add")}
            >
              <PlusIcon /> Добавить пациента
            </button>
          </div>

          {/* Filters */}
          <div className={scss.filters}>
            <div className={scss.searchBox}>
              <SearchIcon />
              <input
                placeholder="Поиск"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select className={scss.select} defaultValue="Март 20, 2025">
              <option>Март 20, 2025</option>
            </select>
            <select className={scss.select} defaultValue="Врач: Елена">
              <option>Врач: Елена</option>
            </select>
          </div>

          {/* Tabs */}
          <div className={scss.tabs}>
            {tabs.map((tab, i) => (
              <button
                key={tab}
                className={`${scss.tab} ${activeTab === i ? scss.activeTab : ""}`}
                onClick={() => setActiveTab(i)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Table */}
          <div className={scss.tableWrap}>
            <table className={scss.table}>
              <thead className={scss.thead}>
                <tr>
                  <th>Дата и время</th>
                  <th>Пациент</th>
                  <th>Врач</th>
                  <th>Способ оплаты</th>
                  <th>Сумма оплаты</th>
                  <th></th>
                </tr>
              </thead>
              <tbody className={scss.tbody}>
                {filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      style={{
                        textAlign: "center",
                        padding: 32,
                        color: "#94a3b8",
                      }}
                    >
                      Записей не найдено
                    </td>
                  </tr>
                ) : (
                  filtered.map((a) => (
                    <tr
                      key={a.id}
                      onClick={() => setSelectedAppointment(a)}
                      style={{ cursor: "pointer" }}
                    >
                      <td>{formatDate(a.date, a.timeStart)}</td>
                      <td>{a.patient.fullName}</td>
                      <td>{a.doctor.name}</td>
                      <td>
                        <div className={scss.paymentCell}>
                          <span
                            className={`${scss.dot} ${a.payment?.method === "CASH" ? scss.green : scss.blue}`}
                          />
                          {a.payment?.method === "CASH"
                            ? "Наличные"
                            : "Безналичные (карта)"}
                        </div>
                      </td>
                      <td>
                        <span className={scss.amount}>
                          {a.payment
                            ? `${a.payment.amount.toLocaleString("ru")}с`
                            : "—"}
                        </span>
                      </td>
                      <td>
                        <ActionsMenu
                          onEdit={() => setSelectedAppointment(a)}
                          onDelete={() => deleteAppointment(a.id)}
                        />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedAppointment && (
        <PatientModal
          appointment={selectedAppointment}
          onClose={() => setSelectedAppointment(null)}
          onUpdate={(id, data) => {
            updateAppointment(
              { id, data },
              { onSuccess: () => setSelectedAppointment(null) },
            );
          }}
        />
      )}
    </section>
  );
};

export default ClientRecords;
