"use client";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import scss from "./Register.module.scss";
import { useSignUp } from "@/api/auth";
import Cookies from "js-cookie";

const ADMIN_SECRET_CODE = "ADMIN2024";

const Register = () => {
  const router = useRouter();
  const { mutateAsync: signUp, isPending } = useSignUp();

  const [role, setRole] = useState<"admin" | "doctor" | "reception">("admin");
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
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const { fio, email, phone, password } = form;

    if (!fio || !email || !phone || !password)
      return "Заполните все основные поля";
    if (!/^[a-zA-Zа-яА-Я\s]+$/.test(fio))
      return "ФИО должно содержать только буквы";
    if (!/^\S+@\S+\.\S+$/.test(email)) return "Введите правильный email";
    if (!/^[0-9]+$/.test(phone))
      return "Номер телефона должен содержать только цифры";
    if (password.length < 6) return "Пароль должен быть минимум 6 символов";
    if (role === "doctor" && (!form.specialization || !form.experience))
      return "Заполните поля врача";
    if (role === "reception" && !form.shift) return "Заполните смену";
    if (role === "admin") {
      if (!form.adminCode) return "Введите код администратора";
      if (form.adminCode !== ADMIN_SECRET_CODE)
        return "Неверный код администратора";
    }

    return "";
  };

  const handleSubmit = async () => {
    const errorMessage = validate();
    if (errorMessage) {
      setError(errorMessage);
      return;
    }

    setError("");

    try {
      const roleMap = {
        admin: "ADMIN",
        doctor: "DOCTOR",
        reception: "RECEPTIONIST",
      } as const;

      const res = await signUp({
        email: form.email,
        password: form.password,
        name: form.fio,
        phone: form.phone,
        role: roleMap[role],
        ...(role === "doctor" && {
          speciality: form.specialization,
          experience: Number(form.experience),
        }),
      });

      if (res.success) {
        Cookies.set("token", res.data.token, { expires: 7 });
        localStorage.setItem("user", JSON.stringify(res.data.user));

        const userRole = res.data.user.role;
        if (userRole === "ADMIN") router.push("/admin");
        else if (userRole === "DOCTOR") router.push("/doctor");
        else if (userRole === "RECEPTIONIST") router.push("/receptionist");
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || "Ошибка при регистрации");
    }
  };

  return (
    <div className="container">
      <div className={scss.wrapper}>
        <div className={scss.card}>
          <h1>Регистрация</h1>
          <p className={scss.subtitle}>Создайте аккаунт для входа в систему</p>

          <div className={scss.form}>
            <p>ФИО</p>
            <input
              name="fio"
              value={form.fio}
              onChange={handleChange}
              type="text"
              placeholder="Введите ФИО"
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
                <p>Стаж (лет)</p>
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
              />
              <p>Администратор</p>
              <button
                type="button"
                className={role === "doctor" ? scss.active : ""}
                onClick={() => setRole("doctor")}
              />
              <p>Врач</p>
              <button
                type="button"
                className={role === "reception" ? scss.active : ""}
                onClick={() => setRole("reception")}
              />
              <p>Ресепшн</p>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            className={scss.registerBtn}
            disabled={isPending}
          >
            {isPending ? "Загрузка..." : "Зарегистрироваться"}
          </button>

          <p className={scss.loginLink}>
            Уже есть аккаунт?{" "}
            <span onClick={() => router.push("/login")}>Войти</span>
          </p>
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
          <button onClick={() => router.push("/login")}>Войти</button>
        </div>
      </div>
    </div>
  );
};

export default Register;
