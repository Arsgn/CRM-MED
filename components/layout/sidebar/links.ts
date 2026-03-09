import { Home, CalendarDays, ClipboardList, Users, FileText, DollarSign, LayoutDashboard, BarChart2 } from "lucide-react";
import { ISidebarLink } from "./types";

export const adminLinks: ISidebarLink[] = [
  { href: "/admin", label: "Рабочий стол", icon: LayoutDashboard },
  { href: "/admin/analytics", label: "Аналитика", icon: BarChart2 },
  { href: "/admin/appointments", label: "Записи врачей", icon: ClipboardList },
  { href: "/admin/calendar", label: "Управление календарем", icon: CalendarDays },
  { href: "/admin/price", label: "Прайс лист", icon: DollarSign },
];

export const doctorLinks: ISidebarLink[] = [
  { href: "/doctor", label: "Записи клиентов", icon: Home },
  { href: "/doctor/calendar", label: "Управление календарем", icon: CalendarDays },
  { href: "/doctor/appointments", label: "Записи врачей", icon: ClipboardList },
  { href: "/doctor/doctors", label: "Список врачей", icon: Users },
  { href: "/doctor/reports", label: "Отчеты", icon: FileText },
  { href: "/doctor/price", label: "Прайс лист", icon: DollarSign },
];

export const receptionistLinks: ISidebarLink[] = [
  { href: "/receptionist", label: "Записи клиентов", icon: Home },
  { href: "/receptionist/calendar", label: "Управление календарем", icon: CalendarDays },
  { href: "/receptionist/appointments", label: "Записи врачей", icon: ClipboardList },
  { href: "/receptionist/doctors", label: "Список врачей", icon: Users },
  { href: "/receptionist/reports", label: "Отчеты", icon: FileText },
  { href: "/receptionist/price", label: "Прайс лист", icon: DollarSign },
];