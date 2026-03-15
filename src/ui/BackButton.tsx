"use client";

import { useRouter } from "next/navigation";
import { ReactNode } from "react";

interface BackButtonProps {
  children: ReactNode;
  className?: string;
}

function BackButton({ children, className = "" }: BackButtonProps) {
  const { back } = useRouter();

  return (
    <button onClick={back} className={`btn ${className}`}>
      {children}
    </button>
  );
}
export default BackButton;
