"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, LogOut } from "lucide-react";
import { ISidebarLink } from "./types";
import scss from "./Sidebar.module.scss";

interface ISidebarProps {
  links: ISidebarLink[];
  profileHref: string;
}

const Sidebar = ({ links, profileHref }: ISidebarProps) => {
  const pathname = usePathname();

  return (
    <aside className={scss.Sidebar}>
      <div className={scss.logo}>CRM - MED</div>

      <nav className={scss.nav}>
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`${scss.link} ${pathname === href ? scss.active : ""}`}
          >
            <Icon size={18} />
            <span>{label}</span>
          </Link>
        ))}
      </nav>

      <div className={scss.bottom}>
        <Link href={profileHref} className={scss.link}>
          <User size={18} />
          <span>Мой профиль</span>
        </Link>
        <button className={scss.link}>
          <LogOut size={18} />
          <span>Выйти</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;