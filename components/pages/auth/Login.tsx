import Link from "next/link";
import scss from "./Login.module.scss";
const Login = () => {
  return (
    <div className="container">
      <div className={scss.login}>
        <h1>онлайн CRM система</h1>
        <p>Для учета клиентов и сделок</p>
        <Link href="/register">
          <button>Войти</button>
        </Link>
      </div>
    </div>
  );
};

export default Login;
