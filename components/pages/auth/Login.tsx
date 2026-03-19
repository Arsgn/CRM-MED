"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import scss from "./Login.module.scss";
import Cookies from "js-cookie";
import { useSignIn } from "@/api/auth";

const Login = () => {
  const router = useRouter();
  const { mutateAsync: signIn, isPending } = useSignIn();

  const [error, setError] = useState("");
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.email || !form.password) return "Заполните все поля";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return "Введите правильный email";
    if (form.password.length < 6)
      return "Пароль должен быть минимум 6 символов";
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
      const res = await signIn({
        email: form.email,
        password: form.password,
      });

      if (res.success) {
        Cookies.set("token", res.data.token, { expires: 7 });
        localStorage.setItem("user", JSON.stringify(res.data.user));

        const role = res.data.user.role;
        if (role === "ADMIN") router.push("/admin");
        else if (role === "DOCTOR") router.push("/doctor");
        else if (role === "RECEPTIONIST") router.push("/receptionist");
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || "Неверный email или пароль");
    }
  };

  return (
    <div className="container">
      <div className={scss.wrapper}>
        <div className={scss.card}>
          <h1>Вход в систему</h1>

          <div className={scss.form}>
            <p>Email</p>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              type="text"
              placeholder="Введите email"
            />

            <p>Пароль</p>
            <input
              name="password"
              value={form.password}
              onChange={handleChange}
              type="password"
              placeholder="Введите пароль"
            />
          </div>

          {error && <p className={scss.error}>{error}</p>}

          <button
            onClick={handleSubmit}
            className={scss.loginBtn}
            disabled={isPending}
          >
            {isPending ? "Загрузка..." : "Войти"}
          </button>

          <p className={scss.registerLink}>
            Нет аккаунта?{" "}
            <span onClick={() => router.push("/register")}>
              Зарегистрироваться
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
