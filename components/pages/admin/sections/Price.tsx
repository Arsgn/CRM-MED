"use client";
import { FC, useState, useRef, useEffect } from "react";
import scss from "./Price.module.scss";
import { useGetPrices } from "@/api/price";
import {
  useCreateCategory,
  useUpdateCategory,
  useDeleteCategory,
  useCreateService,
  useUpdateService,
  useDeleteService,
} from "@/api/categories";

// ─── Icons ─────────────────────────────────────────────────────────────────

const PlusIcon: FC = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const EditIcon: FC = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const TrashIcon: FC = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);

const ChevronIcon: FC = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const XIcon: FC = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const DotsIcon: FC = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
    <circle cx="5" cy="12" r="2" />
    <circle cx="12" cy="12" r="2" />
    <circle cx="19" cy="12" r="2" />
  </svg>
);

// ─── Dropdown Menu ─────────────────────────────────────────────────────────

interface DropdownMenuProps {
  onAddService: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const DropdownMenu: FC<DropdownMenuProps> = ({ onAddService, onEdit, onDelete }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handle = (fn: () => void) => {
    fn();
    setOpen(false);
  };

  return (
    <div className={scss.dropdown} ref={ref}>
      <button
        className={scss.dotsBtn}
        onClick={(e) => { e.stopPropagation(); setOpen((v) => !v); }}
        title="Действия"
      >
        <DotsIcon />
      </button>

      {open && (
        <div className={scss.dropdownMenu} onClick={(e) => e.stopPropagation()}>
          <button
            className={scss.dropdownItem}
            title="Добавить услугу"
            onClick={() => handle(onAddService)}
          >
            <span className={scss.dropdownIconAdd}><PlusIcon /></span>
          </button>

          <div className={scss.dropdownDivider} />

          <button
            className={scss.dropdownItem}
            title="Изменить"
            onClick={() => handle(onEdit)}
          >
            <span className={scss.dropdownIconEdit}><EditIcon /></span>
          </button>

          <div className={scss.dropdownDivider} />

          <button
            className={`${scss.dropdownItem} ${scss.dropdownItemDanger}`}
            title="Удалить"
            onClick={() => handle(onDelete)}
          >
            <span className={scss.dropdownIconDelete}><TrashIcon /></span>
          </button>
        </div>
      )}
    </div>
  );
};

// ─── Modal type ────────────────────────────────────────────────────────────

type ModalType =
  | { kind: "addCategory" }
  | { kind: "editCategory"; category: PRICE.ICategory }
  | { kind: "deleteCategory"; category: PRICE.ICategory }
  | { kind: "addService"; categoryId: number; categoryName: string }
  | { kind: "editService"; service: PRICE.IService; categoryId: number }
  | { kind: "deleteService"; service: PRICE.IService };

// ─── Modal wrapper ─────────────────────────────────────────────────────────

interface ModalProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal: FC<ModalProps> = ({ title, onClose, children }) => (
  <div className={scss.overlay} onClick={onClose}>
    <div className={scss.modal} onClick={(e) => e.stopPropagation()}>
      <div className={scss.modalHeader}>
        <h3>{title}</h3>
        <button className={scss.closeBtn} onClick={onClose}>
          <XIcon />
        </button>
      </div>
      {children}
    </div>
  </div>
);

// ─── Main ──────────────────────────────────────────────────────────────────

const Price: FC = () => {
  const { data, isLoading } = useGetPrices();

  const [modal, setModal] = useState<ModalType | null>(null);
  const [openCategories, setOpenCategories] = useState<Record<number, boolean>>({});
  const [form, setForm] = useState<Record<string, string>>({});
  const [services, setServices] = useState<{ name: string; price: string }[]>([]);
  const [error, setError] = useState("");

  const createCategory = useCreateCategory();
  const updateCategory = useUpdateCategory();
  const deleteCategory = useDeleteCategory();
  const createService = useCreateService();
  const updateService = useUpdateService();
  const deleteService = useDeleteService();

  const categories: PRICE.ICategory[] = data?.data ?? [];

  const isPending =
    createCategory.isPending ||
    updateCategory.isPending ||
    deleteCategory.isPending ||
    createService.isPending ||
    updateService.isPending ||
    deleteService.isPending;

  // ─── Helpers ────────────────────────────────────────────────────────────

  const close = () => {
    setModal(null);
    setForm({});
    setServices([]);
    setError("");
  };

  const toggleCategory = (id: number) =>
    setOpenCategories((prev) => ({ ...prev, [id]: !prev[id] }));

  const openModal = (m: ModalType) => {
    setError("");
    setServices([]);
    if (m.kind === "editCategory") setForm({ name: m.category.name });
    else if (m.kind === "editService") setForm({ name: m.service.name, price: String(m.service.price) });
    else setForm({});
    setModal(m);
  };

  // ─── Submit ─────────────────────────────────────────────────────────────

  const handleSubmit = async () => {
    if (!modal) return;
    setError("");

    try {
      if (modal.kind === "addCategory") {
        if (!form.name?.trim()) { setError("Введите название"); return; }
        const created = await createCategory.mutateAsync({ name: form.name.trim() });
        const validServices = services.filter((s) => s.name.trim() && s.price);
        await Promise.all(
          validServices.map((s) =>
            createService.mutateAsync({
              name: s.name.trim(),
              price: Number(s.price),
              categoryId: created.data.id,
            })
          )
        );

      } else if (modal.kind === "editCategory") {
        if (!form.name?.trim()) { setError("Введите название"); return; }
        await updateCategory.mutateAsync({ id: modal.category.id, name: form.name.trim() });

      } else if (modal.kind === "deleteCategory") {
        await deleteCategory.mutateAsync(modal.category.id);

      } else if (modal.kind === "addService") {
        if (!form.name?.trim() || !form.price) { setError("Заполните все поля"); return; }
        await createService.mutateAsync({
          name: form.name.trim(),
          price: Number(form.price),
          categoryId: modal.categoryId,
        });

      } else if (modal.kind === "editService") {
        if (!form.name?.trim() || !form.price) { setError("Заполните все поля"); return; }
        await updateService.mutateAsync({
          id: modal.service.id,
          name: form.name.trim(),
          price: Number(form.price),
        });

      } else if (modal.kind === "deleteService") {
        await deleteService.mutateAsync(modal.service.id);
      }

      close();
    } catch {
      setError("Ошибка. Попробуйте ещё раз.");
    }
  };

  // ─── Modal render ────────────────────────────────────────────────────────

  const renderModal = () => {
    if (!modal) return null;

    const isDanger = modal.kind === "deleteCategory" || modal.kind === "deleteService";

    let title = "";
    let body: React.ReactNode = null;

    if (modal.kind === "addCategory") {
      title = "Новая категория";
      body = (
        <>
          <label className={scss.field}>
            <span>Название категории</span>
            <input
              autoFocus
              placeholder="Например: Кардиология"
              value={form.name ?? ""}
              onChange={(e) => setForm({ name: e.target.value })}
            />
          </label>

          <div className={scss.servicesBlock}>
            <div className={scss.servicesBlockHeader}>
              <span>Услуги</span>
              <button
                type="button"
                className={scss.addRowBtn}
                onClick={() => setServices((p) => [...p, { name: "", price: "" }])}
              >
                <PlusIcon /> Добавить
              </button>
            </div>

            {services.length === 0 && (
              <p className={scss.servicesEmpty}>Нет услуг — нажмите «Добавить»</p>
            )}

            {services.map((srv, i) => (
              <div key={i} className={scss.serviceInputRow}>
                <input
                  placeholder="Название услуги"
                  value={srv.name}
                  onChange={(e) =>
                    setServices((p) =>
                      p.map((s, idx) => (idx === i ? { ...s, name: e.target.value } : s))
                    )
                  }
                />
                <input
                  type="number"
                  placeholder="Цена"
                  min={0}
                  value={srv.price}
                  onChange={(e) =>
                    setServices((p) =>
                      p.map((s, idx) => (idx === i ? { ...s, price: e.target.value } : s))
                    )
                  }
                />
                <button
                  type="button"
                  className={scss.removeRowBtn}
                  onClick={() => setServices((p) => p.filter((_, idx) => idx !== i))}
                >
                  <XIcon />
                </button>
              </div>
            ))}
          </div>
        </>
      );
    } else if (modal.kind === "editCategory") {
      title = "Изменить категорию";
      body = (
        <label className={scss.field}>
          <span>Название категории</span>
          <input
            autoFocus
            value={form.name ?? ""}
            onChange={(e) => setForm({ name: e.target.value })}
          />
        </label>
      );
    } else if (modal.kind === "deleteCategory") {
      title = "Удалить категорию?";
      body = (
        <p className={scss.dangerText}>
          Вы уверены, что хотите удалить <b>«{modal.category.name}»</b>?
          Все услуги внутри тоже будут удалены.
        </p>
      );
    } else if (modal.kind === "addService") {
      title = `Новая услуга — ${modal.categoryName}`;
      body = (
        <>
          <label className={scss.field}>
            <span>Название услуги</span>
            <input
              autoFocus
              placeholder="Например: Первичный приём"
              value={form.name ?? ""}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            />
          </label>
          <label className={scss.field}>
            <span>Цена (сом)</span>
            <input
              type="number"
              min={0}
              placeholder="1200"
              value={form.price ?? ""}
              onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))}
            />
          </label>
        </>
      );
    } else if (modal.kind === "editService") {
      title = "Изменить услугу";
      body = (
        <>
          <label className={scss.field}>
            <span>Название услуги</span>
            <input
              autoFocus
              value={form.name ?? ""}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            />
          </label>
          <label className={scss.field}>
            <span>Цена (сом)</span>
            <input
              type="number"
              min={0}
              value={form.price ?? ""}
              onChange={(e) => setForm((p) => ({ ...p, price: e.target.value }))}
            />
          </label>
        </>
      );
    } else if (modal.kind === "deleteService") {
      title = "Удалить услугу?";
      body = (
        <p className={scss.dangerText}>
          Удалить услугу <b>«{modal.service.name}»</b>?
        </p>
      );
    }

    return (
      <Modal title={title} onClose={close}>
        <div className={scss.modalBody}>
          {body}
          {error && <p className={scss.error}>{error}</p>}
        </div>
        <div className={scss.modalFooter}>
          <button className={scss.cancelBtn} onClick={close} disabled={isPending}>
            Отмена
          </button>
          <button
            className={isDanger ? scss.dangerBtn : scss.submitBtn}
            onClick={handleSubmit}
            disabled={isPending}
          >
            {isPending ? "..." : isDanger ? "Удалить" : "Сохранить"}
          </button>
        </div>
      </Modal>
    );
  };

  // ─── Render ──────────────────────────────────────────────────────────────

  return (
    <section className={scss.Price}>
      <div className={scss.header}>
        <h2>Прайс лист</h2>
        <button
          className={scss.addCategoryBtn}
          onClick={() => openModal({ kind: "addCategory" })}
        >
          <PlusIcon />
          Добавить категорию
        </button>
      </div>

      {isLoading ? (
        <div className={scss.loading}>Загрузка...</div>
      ) : (
        <div className={scss.list}>
          {categories.map((cat) => {
            const isOpen = openCategories[cat.id] ?? false;
            return (
              <div key={cat.id} className={scss.category}>
                <div className={scss.categoryHeader}>
                  <button
                    className={`${scss.toggle} ${isOpen ? scss.open : ""}`}
                    onClick={() => toggleCategory(cat.id)}
                  >
                    <ChevronIcon />
                  </button>

                  <span
                    className={scss.categoryName}
                    onClick={() => toggleCategory(cat.id)}
                  >
                    {cat.name}
                  </span>

                  {/* <span className={scss.badge}>{cat.services.length}</span> */}

                  <DropdownMenu
                    onAddService={() =>
                      openModal({ kind: "addService", categoryId: cat.id, categoryName: cat.name })
                    }
                    onEdit={() => openModal({ kind: "editCategory", category: cat })}
                    onDelete={() => openModal({ kind: "deleteCategory", category: cat })}
                  />
                </div>

                {isOpen && (
                  <div className={scss.services}>
                    {cat.services.length === 0 ? (
                      <div className={scss.emptyServices}>Нет услуг</div>
                    ) : (
                      cat.services.map((srv) => (
                        <div key={srv.id} className={scss.serviceRow}>
                          <span className={scss.serviceName}>{srv.name}</span>
                          <div className={scss.serviceRight}>
                            <span className={scss.servicePrice}>
                              {srv.price.toLocaleString("ru")} сом
                            </span>
                            <button
                              className={scss.editBtn}
                              title="Изменить"
                              onClick={() =>
                                openModal({ kind: "editService", service: srv, categoryId: cat.id })
                              }
                            >
                              <EditIcon />
                            </button>
                            <button
                              className={scss.deleteBtn}
                              title="Удалить"
                              onClick={() => openModal({ kind: "deleteService", service: srv })}
                            >
                              <TrashIcon />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {renderModal()}
    </section>
  );
};

export default Price;