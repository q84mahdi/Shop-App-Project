import Header from "@/components/Header";
import { ReactNode } from "react";

function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <Header />

      <div className="container h-full xl:max-w-screen-xl">{children}</div>
    </div>
  );
}
export default AuthLayout;
