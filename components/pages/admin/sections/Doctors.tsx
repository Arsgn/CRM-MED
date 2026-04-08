"use client";
import { FC, useRef, useEffect, useState, useMemo } from "react";
import scss from "./Doctors.module.scss";
import { useRouter } from "next/navigation";
import { useGetDoctors, useDeleteDoctor } from "@/api/doctors";
import AddDoctors from "./AddDoctors";

// ─── Icons ─────────────────────────────────────────

const BackIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" width={18} height={18}>
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={16} height={16}>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

// ─── Actions Menu ──────────────────────────────────

const ActionsMenu: FC<{ onEdit: () => void; onDelete: () => void }> = ({ onEdit, onDelete }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  return (
    <div className={scss.actionsWrap} ref={ref}>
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
            ✏️ Редактировать
          </button>
          <button
            className={`${scss.dropItem} ${scss.danger}`}
            onClick={() => {
              onDelete();
              setOpen(false);
            }}
          >
            🗑️ Удалить врача
          </button>
        </div>
      )}
    </div>
  );
};

// ─── Main ──────────────────────────────────────────

const Doctors: FC = () => {
  const router = useRouter();

  const { data, isLoading } = useGetDoctors();
  const { mutate: deleteDoctor } = useDeleteDoctor();

  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("");
  const [showModal, setShowModal] = useState(false);

  const doctors = data?.data ?? [];

  // ✅ departments из doctors
  const departments = useMemo(() => {
    return [...new Set(doctors.map((d) => d.speciality))];
  }, [doctors]);

  // ✅ фильтрация
  const filtered = useMemo(() => {
    return doctors.filter((d) => {
      const matchSearch = d.name
        ?.toLowerCase()
        .includes(search.toLowerCase());

      const matchDept = !deptFilter || d.speciality === deptFilter;

      return matchSearch && matchDept;
    });
  }, [doctors, search, deptFilter]);

  return (
    <section className={scss.Doctors}>
      <div className="container">
        <div className={scss.content}>
          {/* ─── Header ─── */}
          <div className={scss.header}>
            <button className={scss.backBtn} onClick={() => router.back()}>
              <BackIcon />
            </button>

            <h2 className={scss.title}>Список врачей</h2>

            <div className={scss.headerRight}>
              <div className={scss.searchBox}>
                <SearchIcon />
                <input
                  placeholder="Поиск"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                className={scss.select}
                value={deptFilter}
                onChange={(e) => setDeptFilter(e.target.value)}
              >
                <option value="">Отдел: Все</option>

                {departments.map((dep) => (
                  <option key={dep} value={dep}>
                    {dep}
                  </option>
                ))}
              </select>

              <button
                className={scss.addDoctorBtn}
                onClick={() => setShowModal(true)}
              >
                Добавить врача
              </button>
            </div>
          </div>

          {/* ─── List ─── */}
          <div className={scss.list}>
            {isLoading && <p className={scss.loading}>Загрузка...</p>}

            {!isLoading && filtered.length === 0 && (
              <p className={scss.empty}>Врачи не найдены</p>
            )}

            {filtered.map((doctor) => (
              <div key={doctor.id} className={scss.doctorRow}>
                <span className={scss.col}>
                  Специалист: <strong>{doctor.name}</strong>
                </span>

                <span className={scss.col}>
                  кабинет:{" "}
                  <strong>№ {doctor.cabinet ?? "—"}</strong>
                </span>

                <span className={scss.col}>
                  Отделение:{" "}
                  <strong>{doctor.speciality}</strong>
                </span>

                <span className={scss.col}>
                  Телефон: <strong>{doctor.phone ?? "—"}</strong>
                </span>

                <ActionsMenu
                  onEdit={() => alert(`Редактировать: ${doctor.name}`)}
                  onDelete={() => {
                    if (confirm(`Удалить врача ${doctor.name}?`)) {
                      deleteDoctor(doctor.id);
                    }
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Modal ─── */}
      {showModal && <AddDoctors onClose={() => setShowModal(false)} />}
    </section>
  );
};

export default Doctors;