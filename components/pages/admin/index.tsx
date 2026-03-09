"use client";
import { ReactNode } from "react";
import { useSectionStore } from "@/store/useSectionStore";
import Home from "./sections/Home";
import { Analytics } from "./sections/Analytics";
import { Appointments } from "./sections/Appointments";
import { Price } from "./sections/Price";
import { Calendar } from "./sections/Calendar";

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