"use client";
import { FC } from "react";
import scss from "./Addpatient.module.scss";

export const Addpatient: FC = () => {
  return (
    <section className={scss.Addpatient}>
      <div className="container">
        <div className={scss.content}>Addpatient</div>
      </div>
    </section>
  );
};
