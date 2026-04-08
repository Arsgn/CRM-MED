"use client";
import { FC, useState } from "react";
import scss from "./AddDoctors.module.scss";
import { useCreateDoctor } from "@/api/doctors";

interface Props {
  onClose: () => void;
}

const AddDoctors: FC<Props> = ({ onClose }) => {
  const { mutate: createDoctor, isPending } = useCreateDoctor();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    speciality: "",
    cabinet: "",
    experience: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.speciality) {
      alert("Заполни имя и специальность");
      return;
    }

    createDoctor(
      {
        name: form.name,
        phone: form.phone,
        speciality: form.speciality,
        cabinet: form.cabinet,
        experience: Number(form.experience),
      },
      {
        onSuccess: () => {
          onClose();
        },
      },
    );
  };

  return (
    <div className={scss.overlay}>
      <div className={scss.modal}>
        <h3>Добавить врача</h3>

        <input
          className={scss.inputField}
          name="name"
          placeholder="Имя"
          value={form.name}
          onChange={handleChange}
        />
        <input
          className={scss.inputField}
          name="phone"
          placeholder="Телефон"
          value={form.phone}
          onChange={handleChange}
        />
        <input
          className={scss.inputField}
          name="speciality"
          placeholder="Специальность"
          value={form.speciality}
          onChange={handleChange}
        />
        <input
          className={scss.inputField}
          name="cabinet"
          placeholder="Кабинет"
          value={form.cabinet}
          onChange={handleChange}
        />
        <input
          className={scss.inputField}
          name="experience"
          placeholder="Стаж (лет)"
          value={form.experience}
          onChange={handleChange}
        />

        <div className={scss.actions}>
          <button
            className={`${scss.button} ${scss.cancelButton}`}
            onClick={onClose}
          >
            Отмена
          </button>
          <button
            className={`${scss.button} ${scss.submitButton}`}
            onClick={handleSubmit}
            disabled={isPending}
          >
            {isPending ? "Создание..." : "Создать"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddDoctors;
