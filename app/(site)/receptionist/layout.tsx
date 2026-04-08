import { FC, ReactNode } from "react";
import SidebarReceptionist from "@/components/layout/sidebar/SidebarReceptionist";
import scss from "@/components/layout/LayoutSite.module.scss";

interface ILayoutProps {
  children: ReactNode;
}

const Layout: FC<ILayoutProps> = ({ children }) => {
  return (
    <div className={scss.LayoutSite}>
      <SidebarReceptionist />
      <main className={scss.main}>{children}</main>
    </div>
  );
};

export default Layout;
