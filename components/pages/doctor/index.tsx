"use client";
import { ReactNode, useState } from "react";
import ClientRecords from "./sections/ClientRecords";
import Doctors from "./sections/Doctors";

type DoctorSection = "clients" | "doctors";

const sections: Record<DoctorSection, ReactNode> = {
  clients: <ClientRecords />,
  doctors: <Doctors />,
};

export default function DoctorPage() {
  const [active, setActive] = useState<DoctorSection>("clients");
  return <>{sections[active]}</>;
}
