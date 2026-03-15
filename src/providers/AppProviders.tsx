"use client";

import { DarkModeProvider } from "@/contexts/DarkModeContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode } from "react";

function AppProviders({ children }: { children: ReactNode }) {
  const queryClient = new QueryClient();

  return (
    <DarkModeProvider>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </DarkModeProvider>
  );
}
export default AppProviders;
