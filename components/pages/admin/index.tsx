"use client";
import { ReactNode } from "react";
import { useSectionStore } from "@/store/useSectionStore";
import { Analytics } from "./sections/Analytics";
import { Appointments } from "./sections/Appointments";
import { Calendar } from "./sections/Calendar";
import Price from "./sections/Price";
import Doctors from "./sections/Doctors";
import ClientRecords from "./sections/ClientRecords";

type Section = "clients" | "analytics" | "appointments" | "doctors" | "calendar" | "price";

const sections: Record<Section, ReactNode> = {
  clients: <ClientRecords />,
  analytics: <Analytics />,
  appointments: <Appointments />,
  doctors: <Doctors />,
  calendar: <Calendar />,
  price: <Price />,
};

export default function AdminPage() {
  const { active } = useSectionStore();
  return <>{sections[(active as Section) || "clients"]}</>;
}