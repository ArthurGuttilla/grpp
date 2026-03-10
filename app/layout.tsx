import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/layout/sidebar";
import OracleWidget from "@/components/oracle/oracle-widget";

export const metadata: Metadata = {
  title: "GRPP Command Center",
  description: "Plataforma de Gestão Centralizada para Produtoras de Eventos",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 ml-[260px] min-h-screen flex flex-col bg-slate-50">
            {children}
          </main>
        </div>
        <OracleWidget />
      </body>
    </html>
  );
}
