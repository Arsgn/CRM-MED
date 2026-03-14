import { FC, ReactNode } from "react";
import { LogIn } from "lucide-react";

interface ILayoutProps {
  children: ReactNode;
}

const Layout: FC<ILayoutProps> = ({ children }) => {
  return (
    <div>
      <LogIn />
      <main>{children}</main>
    </div>
  );
};

export default Layout;
