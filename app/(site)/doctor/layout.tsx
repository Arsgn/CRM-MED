import { FC, ReactNode } from "react";
import SidebarDoctor from "@/components/layout/sidebar/SidebarDoctor";
import scss from "@/components/layout/LayoutSite.module.scss";

interface ILayoutProps {
  children: ReactNode;
}

const Layout: FC<ILayoutProps> = ({ children }) => {
  return (
    <div className={scss.LayoutSite}>
      <SidebarDoctor />
      <main className={scss.main}>{children}</main>
    </div>
  );
};

export default Layout;
