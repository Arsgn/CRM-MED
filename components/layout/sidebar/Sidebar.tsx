"use client";
import Link from "next/link";
import { User, LogOut } from "lucide-react";
import { useSectionStore } from "@/store/useSectionStore";
import { ISidebarLink } from "./types";
import scss from "./Sidebar.module.scss";

interface ISidebarProps {
  links: ISidebarLink[];
  profileHref: string;
}

const Sidebar = ({ links, profileHref }: ISidebarProps) => {
  const { active, setActive } = useSectionStore();

  return (
    <aside className={scss.Sidebar}>
      <div className={scss.logo}>CRM - MED</div>

      <nav className={scss.nav}>
        {links.map(({ href, label, icon: Icon, section }) => (
          <button
            key={href}
            onClick={() => setActive(section)}
            className={`${scss.link} ${active === section ? scss.active : ""}`}
          >
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
        
      <div className={scss.bottom}>
        <Link href={profileHref} className={scss.link}>
          <User size={18} />
          <span>Мой профиль</span>
        </Link>
        <button className={scss.link}>
          <LogOut size={18} />
          <span>Выйти</span>/
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;