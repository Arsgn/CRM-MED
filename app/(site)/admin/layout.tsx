import { FC, ReactNode } from "react";
import SidebarAdmin from "@/components/layout/sidebar/SidebarAdmin";
import scss from "@/components/layout/LayoutSite.module.scss";

interface ILayoutProps {
  children: ReactNode;
}

const Layout: FC<ILayoutProps> = ({ children }) => {
  return (
    <div className={scss.LayoutSite}>
      <SidebarAdmin />
      <main className={scss.main}>{children}</main>
    </div>
  );
};

export default Layout;
