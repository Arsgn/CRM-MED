"use client";
import { FC, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import scss from "./AddPatient.module.scss";
import { useGetPrices } from "@/api/price";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/api";
import { useCreateAppointment } from "@/api/appointments";

interface IDoctor {
  id: number;
  name: string;
  doctorProfile: { speciality: string; cabinet: string | null } | null;
}

interface IFormData {
  fio: string;
  dob: string;
  gender: string;
  phoneCode: string;
  phone: string;
  categoryId: number;
  doctorId: number;
  serviceId: number;
  status: "WAITING" | "SCHEDULED" | "CANCELLED";
  time: string;
  registrator: string;
}

const statuses = [
  { label: "Живая очередь", value: "WAITING" as const },
  { label: "Предзапись", value: "SCHEDULED" as const },
  { label: "Отменённые", value: "CANCELLED" as const },
];

const BackIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const useGetDoctors = () =>
  useQuery<{ success: boolean; data: IDoctor[] }>({
    queryKey: ["doctors"],
    queryFn: async () => {
      const res = await api.get("/doctors/get");
      return res.data;
    },
  });

const Step1: FC<{ onNext: (data: IFormData) => void; onBack: () => void }> = ({
  onNext,
  onBack,
}) => {
  const { data: pricesData, isLoading: pricesLoading } = useGetPrices();
  const { data: doctorsData, isLoading: doctorsLoading } = useGetDoctors();

  const categories = pricesData?.data ?? [];
  const doctors = doctorsData?.data ?? [];

  const [form, setForm] = useState<IFormData>({
    fio: "",
    dob: "",
    gender: "Женский",
    phoneCode: "+996",
    phone: "",
    categoryId: 0,
    doctorId: 0,
    serviceId: 0,
    status: "WAITING",
    time: "",
    registrator: "Артем Исанов",
  });

  useEffect(() => {
    if (!form.categoryId || doctors.length === 0 || categories.length === 0)
      return;

    const selectedCategory = categories.find(
      (c) => c.id === Number(form.categoryId),
    );
    if (!selectedCategory) return;

    const matchedDoctor = doctors.find((d) => {
      if (!d.doctorProfile?.speciality) return false;
      // Сравниваем название отделения и специализацию врача по регистру и без пробелов
      return d.doctorProfile.speciality
        .toLowerCase()
        .includes(selectedCategory.name.toLowerCase());
    });

    setForm((prev) => ({
      ...prev,
      doctorId: matchedDoctor ? matchedDoctor.id : 0,
      serviceId: 0,
    }));
  }, [form.categoryId, doctors, categories]);

  const set =
    (key: keyof IFormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const selectedCategory = categories.find(
    (c) => c.id === Number(form.categoryId),
  );
  const selectedDoctor = doctors.find((d) => d.id === Number(form.doctorId));

  if (pricesLoading || doctorsLoading)
    return <div className={scss.loading}>Загрузка...</div>;

  return (
    <>
      <div className={scss.grid}>
        <div className={scss.field}>
          <label>ФИО</label>
          <input
            className={scss.input}
            placeholder="Введите ФИО"
            value={form.fio}
            onChange={set("fio")}
          />
        </div>
        <div className={scss.field}>
          <label>Дата рождения</label>
          <input
            className={scss.input}
            type="date"
            value={form.dob}
            onChange={set("dob")}
          />
        </div>
        <div className={scss.field}>
          <label>Пол</label>
          <select
            className={scss.select}
            value={form.gender}
            onChange={set("gender")}
          >
            <option>Женский</option>
            <option>Мужской</option>
          </select>
        </div>
      </div>

      <div className={scss.grid}>
        <div className={scss.field}>
          <label>Телефон номер</label>
          <div className={scss.phoneRow}>
            <select
              className={scss.phoneCode}
              value={form.phoneCode}
              onChange={set("phoneCode")}
            >
              <option>+996</option>
              <option>+7</option>
              <option>+1</option>
            </select>
            <input
              className={scss.input}
              placeholder="000 000 000"
              value={form.phone}
              onChange={set("phone")}
            />
          </div>
        </div>

        {/* Отделение — триггер для авто-выбора врача */}
        <div className={scss.field}>
          <label>Отделение</label>
          <select
            className={scss.select}
            value={form.categoryId}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                categoryId: Number(e.target.value),
                serviceId: 0,
              }))
            }
          >
            <option value={0} disabled>
              Выберите отделение
            </option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className={scss.field}>
          <label>Врач</label>
          <input
            className={scss.input}
            value={
              selectedDoctor
                ? `${selectedDoctor.name}${
                    selectedDoctor.doctorProfile?.cabinet
                      ? ` — каб. ${selectedDoctor.doctorProfile.cabinet}`
                      : ""
                  }`
                : form.categoryId
                  ? "Врач не найден в этом отделении"
                  : "Сначала выберите отделение"
            }
            readOnly
            style={{
              background: "#f8faff",
              color: selectedDoctor ? "#1e293b" : "#94a3b8",
              cursor: "default",
            }}
          />
        </div>
      </div>

      <div className={scss.grid}>
        <div className={scss.field}>
          <label>Услуги врача</label>
          <select
            className={scss.select}
            value={form.serviceId}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                serviceId: Number(e.target.value),
              }))
            }
            disabled={!selectedCategory}
          >
            <option value={0} disabled>
              Выберите услугу
            </option>
            {selectedCategory?.services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} — {s.price?.toLocaleString("ru")} с
              </option>
            ))}
          </select>
        </div>

        <div className={scss.field}>
          <label>Регистратор</label>
          <select
            className={scss.select}
            value={form.registrator}
            onChange={set("registrator")}
          >
            <option>Артем Исанов</option>
            <option>Анна Петрова</option>
            <option>Дмитрий Соколов</option>
          </select>
        </div>

        <div className={scss.field}>
          <label>Кабинет</label>
          <input
            className={scss.input}
            value={
              selectedDoctor?.doctorProfile?.cabinet
                ? `${selectedDoctor.doctorProfile.cabinet} кабинет`
                : "—"
            }
            readOnly
            style={{
              background: "#f8faff",
              color: "#64748b",
              cursor: "default",
            }}
          />
        </div>
      </div>

      <div className={scss.grid}>
        <div className={scss.field}>
          <label>Укажите время</label>
          <input
            className={scss.input}
            placeholder="18:00 - 20:00"
            value={form.time}
            onChange={set("time")}
          />
        </div>
        <div className={scss.field}>
          <label>Статус пациента</label>
          <div className={scss.statusGroup}>
            {statuses.map((s) => (
              <button
                key={s.value}
                type="button"
                className={`${scss.statusBtn} ${form.status === s.value ? scss.active : ""}`}
                onClick={() =>  
                  setForm((prev) => ({ ...prev, status: s.value }))
                }
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={scss.footer}>
        <button className={scss.btnSecondary} onClick={onBack}>
          Назад
        </button>
        <button
          className={scss.btnPrimary}
          onClick={() => onNext(form)}
          disabled={
            !form.fio ||
            form.doctorId === 0 ||
            form.serviceId === 0 ||
            !form.time
          }
        >
          Далее
        </button>
      </div>
    </>
  );
};

const Step2: FC<{ data: IFormData; onBack: () => void }> = ({
  data,
  onBack,
}) => {
  const router = useRouter();
  const { data: pricesData } = useGetPrices();
  const { data: doctorsData } = useGetDoctors();
  const { mutate: createAppointment, isPending } = useCreateAppointment();

  const [payMethod, setPayMethod] = useState<"CASH" | "CARD">("CASH");
  const [amountInput, setAmountInput] = useState("");

  const categories = pricesData?.data ?? [];
  const doctors = doctorsData?.data ?? [];

  const selectedCategory = categories.find(
    (c) => c.id === Number(data.categoryId),
  );
  const selectedService = selectedCategory?.services.find(
    (s) => s.id === Number(data.serviceId),
  );
  const selectedDoctor = doctors.find((d) => d.id === Number(data.doctorId));

  const price = selectedService?.price ?? 0;
  const paid = parseFloat(amountInput.replace(/\D/g, "")) || 0;
  const change = paid - price;

  const [timeStart, timeEnd] = data.time.includes("-")
    ? data.time.split("-").map((t) => t.trim())
    : [data.time, data.time];

  const handlePay = () => {
    createAppointment(
      {
        fullName: data.fio,
        phone: `${data.phoneCode}${data.phone}`,
        birthDate: data.dob,
        gender: data.gender,
        doctorId: Number(data.doctorId),
        serviceId: Number(data.serviceId),
        status: data.status,
        timeStart,
        timeEnd,
        paymentMethod: payMethod,
        amount: price,
      },
      { onSuccess: () => router.back() },
    );
  };

  return (
    <>
      <div className={scss.paymentCard}>
        <div className={scss.paymentRow}>
          <span className={scss.payLabel}>Пациент</span>
          <span className={scss.payValue}>{data.fio}</span>
        </div>
        <div className={scss.paymentRow}>
          <span className={scss.payLabel}>Врач</span>
          <span className={scss.payValue}>
            {selectedDoctor?.name}
            {selectedDoctor?.doctorProfile?.cabinet
              ? ` ${selectedDoctor.doctorProfile.cabinet}- кабинет`
              : ""}
          </span>
        </div>
        <div className={scss.paymentRow}>
          <span className={scss.payLabel}>Услуга</span>
          <span className={scss.payValue}>{selectedService?.name}</span>
        </div>
        <hr className={scss.divider} />
        <div className={scss.totalAmount}>
          К оплате: {price.toLocaleString("ru")} с
        </div>
        <div className={scss.change}>
          Сдача: {change > 0 ? `${change.toLocaleString("ru")} с` : "0,00 с"}
        </div>

        <p className={scss.payMethodLabel}>Выберите способ оплаты:</p>
        <div className={scss.radioGroup}>
          <label className={scss.radioBtn}>
            <input
              type="radio"
              checked={payMethod === "CASH"}
              onChange={() => setPayMethod("CASH")}
            />
            Наличные
          </label>
          <label className={scss.radioBtn}>
            <input
              type="radio"
              checked={payMethod === "CARD"}
              onChange={() => setPayMethod("CARD")}
            />
            Безналичные (карта)
          </label>
        </div>

        {payMethod === "CASH" && (
          <div className={scss.field}>
            <label>Наличными</label>
            <input
              className={scss.input}
              placeholder={`${price.toLocaleString("ru")} с`}
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              style={{ maxWidth: 200 }}
            />
          </div>
        )}
      </div>

      <div className={scss.footer}>
        <button className={scss.btnSecondary} onClick={onBack}>
          Назад
        </button>
        <button
          className={scss.btnPrimary}
          onClick={handlePay}
          disabled={isPending}
        >
          {isPending ? "Сохранение..." : "Принять оплату"}
        </button>
      </div>
    </>
  );
};

const AddPatient: FC = () => {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [formData, setFormData] = useState<IFormData | null>(null);

  return (
    <section className={scss.AddPatient}>
      <div className="container">
        <div className={scss.content}>
          <div className={scss.header}>
            <button
              className={scss.backLink}
              onClick={step === 1 ? () => router.back() : () => setStep(1)}
            >
              <BackIcon /> {step === 1 ? "Записи клиентов" : "Назад"}
            </button>
            <h2 className={scss.pageTitle}>Добавить пациента</h2>
            <div className={scss.spacer} />
          </div>

          {step === 1 && (
            <Step1
              onNext={(d) => {
                setFormData(d);
                setStep(2);
              }}
              onBack={() => router.back()}
            />
          )}
          {step === 2 && formData && (
            <Step2 data={formData} onBack={() => setStep(1)} />
          )}
        </div>
      </div>
    </section>
  );
};

export default AddPatient;
