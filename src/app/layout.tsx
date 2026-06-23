import type { Metadata } from "next";
import "./globals.css";



export const metadata: Metadata = {
  title: "Tuise - Gestão Integrada",
  description: "Transformando a Gestão Integrada em eficiência operacional. Soluções estratégicas em locação de ambulâncias, gestão de recursos humanos e cuidados domiciliares ...",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br" >
      <body>{children}</body>
    </html>
  );
}
