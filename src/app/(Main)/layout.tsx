import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { ReactNode } from "react";

function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <Header />

      <div className="container h-full xl:max-w-screen-xl">{children}</div>

      <Footer />
    </div>
  );
}
export default MainLayout;
