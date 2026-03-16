import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { ReactNode } from "react";

function MainLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />

      <main className="container h-full xl:max-w-screen-xl">{children}</main>

      <Footer />
    </>
  );
}
export default MainLayout;
