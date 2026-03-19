import { FC, ReactNode } from "react";
import scss from "./LayoutSite.module.scss";
import Header from "./header/Header";
import Page from "@/app/page";
import Footer from "./footer/Footer";

interface ILayoutSiteProps {
  children: ReactNode;
}

const LayoutSite: FC<ILayoutSiteProps> = ({ children }) => {
  return (
    <div className={scss.LayoutSite}>
      <div className={scss.content}>
        <Header />
        <main className={scss.main}>{children}</main>
        <Footer />
      </div>
    </div>
  );
};

export default LayoutSite;
