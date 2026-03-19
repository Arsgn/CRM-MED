"use client";
import { FC, useState, useRef, useEffect } from "react";
import scss from "./ClientRecords.module.scss";
import { useRouter } from "next/navigation";

/* ── Types ── */
interface IRecord {
  id: number;
  datetime: string;
  patient: string;
  doctor: string;
  payment: "cash" | "card";
  amount: string;
}

/* ── Mock data ── */
const mockRecords: IRecord[] = [
  {
    id: 1,
    datetime: "Март 20, 12:09",
    patient: "Иванов Иван",
    doctor: "Смирнова Елена",
    payment: "card",
    amount: "5000с",
  },
  {
    id: 2,
    datetime: "Март 20, 12:09",
    patient: "Петров Алексей",
    doctor: "Смирнова Елена",
    payment: "cash",
    amount: "5000с",
  },
  {
    id: 3,
    datetime: "Март 20, 13:00",
    patient: "Сидорова Анна",
    doctor: "Смирнова Елена",
    payment: "cash",
    amount: "3500с",
  },
  {
    id: 4,
    datetime: "Март 20, 13:30",
    patient: "Кузнецов Дмитрий",
    doctor: "Смирнова Елена",
    payment: "cash",
    amount: "2000с",
  },
  {
    id: 5,
    datetime: "Март 20, 14:00",
    patient: "Новикова Мария",
    doctor: "Смирнова Елена",
    payment: "card",
    amount: "4500с",
  },
  {
    id: 6,
    datetime: "Март 20, 14:30",
    patient: "Морозов Игорь",
    doctor: "Смирнова Елена",
    payment: "cash",
    amount: "5000с",
  },
  {
    id: 7,
    datetime: "Март 20, 15:00",
    patient: "Волкова Ольга",
    doctor: "Смирнова Елена",
    payment: "card",
    amount: "1200с",
  },
  {
    id: 8,
    datetime: "Март 20, 15:30",
    patient: "Зайцев Павел",
    doctor: "Смирнова Елена",
    payment: "cash",
    amount: "5000с",
  },
  {
    id: 9,
    datetime: "Март 20, 16:00",
    patient: "Козлова Наталья",
    doctor: "Смирнова Елена",
    payment: "cash",
    amount: "3000с",
  },
  {
    id: 10,
    datetime: "Март 20, 16:30",
    patient: "Лебедев Сергей",
    doctor: "Смирнова Елена",
    payment: "cash",
    amount: "5000с",
  },
  {
    id: 11,
    datetime: "Март 20, 17:00",
    patient: "Попова Татьяна",
    doctor: "Смирнова Елена",
    payment: "card",
    amount: "6000с",
  },
];

const tabs = [
  "Кардиология",
  "Терапия",
  "Неврология",
  "УЗИ",
  "Рентген и КТ",
  "Велоэргометрия (ВЭМ)",
  "Допплерография сосудов",
];

/* ── Dropdown menu ── */
const ActionsMenu: FC<{ onEdit: () => void; onDelete: () => void }> = ({
  onEdit,
  onDelete,
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className={scss.actionsCell} ref={ref}>
      <button
        className={`${scss.menuBtn} ${open ? scss.active : ""}`}
        onClick={() => setOpen((p) => !p)}
      >
        •••
      </button>
      {open && (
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
            onClick={() => {
              onDelete();
              setOpen(false);
            }}
          >
            <TrashIcon /> Удалить пациента
          </button>
        </div>
      )}
    </div>
  );
};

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

/* ── Main component ── */
const ClientRecords: FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [search, setSearch] = useState("");
  const [records, setRecords] = useState<IRecord[]>(mockRecords);
  const router = useRouter();

  const filtered = records.filter(
    (r) =>
      r.patient.toLowerCase().includes(search.toLowerCase()) ||
      r.doctor.toLowerCase().includes(search.toLowerCase()),
  );

  const handleDelete = (id: number) =>
    setRecords((prev) => prev.filter((r) => r.id !== id));

  return (
    <section className={scss.ClientRecords}>
      <div className="container">
        <div className={scss.content}>
          {/* Header */}
          <div className={scss.header}>
            <h2 className={scss.pageTitle}>Записи клиентов</h2>
            <button
              className={scss.addBtn}
              onClick={() => router.push('/doctor/patients/add')}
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
              <option>Март 21, 2025</option>
              <option>Март 22, 2025</option>
            </select>
            <select className={scss.select} defaultValue="Врач: Елена">
              <option>Врач: Елена</option>
              <option>Врач: Алексей</option>
              <option>Врач: Мария</option>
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
                {filtered.map((record) => (
                  <tr key={record.id}>
                    <td>{record.datetime}</td>
                    <td>{record.patient}</td>
                    <td>{record.doctor}</td>
                    <td>
                      <div className={scss.paymentCell}>
                        <span
                          className={`${scss.dot} ${record.payment === "cash" ? scss.green : scss.blue}`}
                        />
                        {record.payment === "cash"
                          ? "Наличные"
                          : "Безналичные (карта)"}
                      </div>
                    </td>
                    <td>
                      <span className={scss.amount}>{record.amount}</span>
                    </td>
                    <td>
                      <ActionsMenu
                        onEdit={() => alert(`Редактировать: ${record.patient}`)}
                        onDelete={() => handleDelete(record.id)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientRecords;
