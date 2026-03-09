"use client";
import { ReactNode } from "react";
import { useSectionStore } from "@/store/useSectionStore";
import ClientRecords from "./sections/ClientRecords";
import { Appointments } from "./sections/Appointments";
import { Doctors } from "./sections/Doctors";
import { Reports } from "./sections/Reports";
import { Price } from "./sections/Price";
import { Calendar } from "./sections/Calendar";

type Section = "clients" | "calendar" | "appointments" | "doctors" | "reports" | "price";

const sections: Record<Section, ReactNode> = {
  clients: <ClientRecords />,
  calendar: <Calendar />,
  appointments: <Appointments />,
  doctors: <Doctors />,
  reports: <Reports />,
  price: <Price />,
};

export default function ReceptionistPage() {
  const { active } = useSectionStore();
  return <>{sections[(active as Section) || "clients"]}</>;
}