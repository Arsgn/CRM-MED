"use client";
import { ReactNode } from "react";
import { useSectionStore } from "@/store/useSectionStore";
import Home from "./sections/Home";
import { Analytics } from "./sections/Analytics";
import { Appointments } from "./sections/Appointments";
import { Calendar } from "./sections/Calendar";
import Price from "./sections/Price";

type Section = "home" | "analytics" | "appointments" | "calendar" | "price";

const sections: Record<Section, ReactNode> = {
  home: <Home />,
  analytics: <Analytics />,
  appointments: <Appointments />,
  calendar: <Calendar />,
  price: <Price />,
};

export default function AdminPage() {
  const { active } = useSectionStore();
  return <>{sections[(active as Section) || "home"]}</>;
}