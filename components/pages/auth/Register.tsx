"use client";
import { useState } from "react";
import Image from "next/image";
import scss from "./Register.module.scss";

const Register = () => {
  const [role, setRole] = useState("admin");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    fio: "",
    email: "",
    phone: "",
    password: "",
    specialization: "",
    experience: "",
    shift: "",
    adminCode: "",
  });


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    const { fio, email, phone, password } = form;

    if (!fio || !email || !phone || !password) {
      return "Заполните все основные поля";
    }

    const fioRegex = /^[a-zA-Zа-яА-Я\s]+$/;
    if (!fioRegex.test(fio)) {
      return "ФИО должно содержать только буквы";
    }

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      return "Введите правильный email";
    }

    const phoneRegex = /^[0-9]+$/;
    if (!phoneRegex.test(phone)) {
      return "Номер телефона должен содержать только цифры";
    }

    if (password.length < 6) {
      return "Пароль должен быть минимум 6 символов";
    }

    if (role === "doctor") {
      if (!form.specialization || !form.experience) {
        return "Заполните поля врача";
      }
    }

    if (role === "reception") {
      if (!form.shift) {
        return "Заполните смену";
      }
    }

    if (role === "admin") {
      if (!form.adminCode) {
        return "Введите код администратора";
      }
    }
    return "";
  };

  const handleSubmit = () => {
    const errorMessage = validate();

    if (errorMessage) {
      setError(errorMessage);
      return;
    }

    setError("");

    alert("Регистрация успешна ✅");

    setForm({
      fio: "",
      email: "",
      phone: "",
      password: "",
      specialization: "",
      experience: "",
      shift: "",
      adminCode: "",
    });

    setRole("admin");
  };

  return (
    <div className="container">
      <div className={scss.wrapper}>
        <div className={scss.card}>
          <h1>Войти в систему</h1>

          <div className={scss.form}>
            <p>FIO</p>
            <input
              name="fio"
              value={form.fio}
              onChange={handleChange}
              type="text"
              placeholder="Введите FIO"
            />

            <p>Email</p>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              type="text"
              placeholder="Введите email"
            />

            <p>Номер телефона</p>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              type="text"
              placeholder="Введите номер телефона"
            />

            <p>Пароль</p>
            <input
              name="password"
              value={form.password}
              onChange={handleChange}
              type="password"
              placeholder="Введите пароль"
            />

            {role === "admin" && (
              <>
                <p>Код администратора</p>
                <input
                  name="adminCode"
                  value={form.adminCode}
                  onChange={handleChange}
                  type="text"
                  placeholder="Введите код администратора"
                />
              </>
            )}

            {role === "doctor" && (
              <>
                <p>Специализация</p>
                <input
                  name="specialization"
                  value={form.specialization}
                  onChange={handleChange}
                  type="text"
                  placeholder="Введите специализацию"
                />

                <p>Стаж</p>
                <input
                  name="experience"
                  value={form.experience}
                  onChange={handleChange}
                  type="text"
                  placeholder="Введите стаж"
                />
              </>
            )}

            {role === "reception" && (
              <>
                <p>Рабочая смена</p>
                <input
                  name="shift"
                  value={form.shift}
                  onChange={handleChange}
                  type="text"
                  placeholder="Введите смену"
                />
              </>
            )}
          </div>

          {error && <p className={scss.error}>{error}</p>}

          <div className={scss.role}>
            <p>Выберите роль</p>

            <div className={scss.roleItem}>
              <button
                type="button"
                className={role === "admin" ? scss.active : ""}
                onClick={() => setRole("admin")}
              ></button>
              <p>Администратор</p>

              <button
                type="button"
                className={role === "doctor" ? scss.active : ""}
                onClick={() => setRole("doctor")}
              ></button>
              <p>Врач</p>

              <button
                type="button"
                className={role === "reception" ? scss.active : ""}
                onClick={() => setRole("reception")}
              ></button>
              <p>Ресепшн</p>
            </div>
          </div>

          <button onClick={handleSubmit} className={scss.registerBtn}>
            Зарегистрироваться
          </button>
        </div>

        <Image
          className={scss.login_image}
          src="/login.svg"
          alt="register"
          width={500}
          height={500}
        />

        <div className={scss.image}>
          <h1>Добро пожаловать!</h1>
          <p>
            Присоединяйтесь к нашей CRM для медицинского центра! Оптимизируйте
            работу, следите за расписанием и обеспечивайте лучший сервис
            пациентам.
          </p>
          <button>регистрация</button>
        </div>
      </div>
    </div>
  );
};

export default Register;
