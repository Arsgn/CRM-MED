import { Home, CalendarDays, ClipboardList, Users, FileText, DollarSign, LayoutDashboard, BarChart2 } from "lucide-react";
import { ISidebarLink } from "./types";

export const adminLinks: ISidebarLink[] = [
  { href: "/admin/clients", section: "clients", label: "Записи клиентов", icon: ClipboardList },
  { href: "/admin/analytics", section: "analytics", label: "Аналитика", icon: BarChart2 },
  { href: "/admin/doctors", section: "doctors", label: "Список врачей", icon: Users },
  { href: "/admin/appointments", section: "appointments", label: "Записи врачей", icon: FileText },
  { href: "/admin/calendar", section: "calendar", label: "Управление календарем", icon: CalendarDays },
  { href: "/admin/price", section: "price", label: "Прайс лист", icon: DollarSign },
];

export const doctorLinks: ISidebarLink[] = [
  { href: "/doctor", section: "clients", label: "Записи клиентов", icon: Home },
  { href: "/doctor/calendar", section: "calendar", label: "Управление календарем", icon: CalendarDays },
  { href: "/doctor/appointments", section: "appointments", label: "Записи врачей", icon: ClipboardList },
  { href: "/doctor/doctors", section: "doctors", label: "Список врачей", icon: Users },
  { href: "/doctor/reports", section: "reports", label: "Отчеты", icon: FileText },
  { href: "/doctor/price", section: "price", label: "Прайс лист", icon: DollarSign },
];

export const receptionistLinks: ISidebarLink[] = [
  { href: "/receptionist", section: "clients", label: "Записи клиентов", icon: Home },
  { href: "/receptionist/calendar", section: "calendar", label: "Управление календарем", icon: CalendarDays },
  { href: "/receptionist/appointments", section: "appointments", label: "Записи врачей", icon: ClipboardList },
  { href: "/receptionist/doctors", section: "doctors", label: "Список врачей", icon: Users },
  { href: "/receptionist/reports", section: "reports", label: "Отчеты", icon: FileText },
  { href: "/receptionist/price", section: "price", label: "Прайс лист", icon: DollarSign },
];