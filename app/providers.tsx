"use client";

import { ThemeProvider } from "next-themes";
import { Provider } from "jotai";
import { AuthProvider } from "@/components/Auth/AuthContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider>
      <ThemeProvider attribute="class" enableSystem={false} defaultTheme="light">
        <AuthProvider>
          {children}
        </AuthProvider>
      </ThemeProvider>
    </Provider>
  );
}
