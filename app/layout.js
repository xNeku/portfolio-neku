import { Inter } from "next/font/google";
import "./globals.css"; // <--- ESTA LÍNEA ES CRÍTICA

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Neku Portfolio",
  description: "Desarrollador Full Stack & SysAdmin",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  );
}