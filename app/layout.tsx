import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { IzelitasDisplay } from "@/components/gamificacion/IzelitasDisplay";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "IZEL",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${playfair.variable} ${dmSans.variable} h-full`}>
      <body className="h-full flex overflow-hidden desktop-bg">
        <div className="app-container">
          <IzelitasDisplay />
          <main className="main-content flex-1 h-full overflow-y-auto">
            {children}
          </main>
          <Navbar />
        </div>

        <style dangerouslySetInnerHTML={{__html: `
          /* Por defecto (móvil), el body y app-container ocupan todo y tienen el patrón */
          .desktop-bg {
            background-color: #FDF9F1;
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='90'%3E%3Cdefs%3E%3Cpattern id='m1' width='24' height='30' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 0 26 v -12 h 4 v 8 h 8 v -16 h -8 v -4 h 16 v 24 h 4' fill='none' stroke='%23D4AF37' stroke-width='2' stroke-opacity='0.15'/%3E%3Crect x='6' y='10' width='4' height='8' fill='%23D4AF37' fill-opacity='0.15'/%3E%3C/pattern%3E%3Cpattern id='m2' width='16' height='30' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 0 26 v -12 h 8 v 12 h 8' fill='none' stroke='%23D4AF37' stroke-width='2' stroke-opacity='0.15'/%3E%3Crect x='2' y='18' width='4' height='6' fill='%23D4AF37' fill-opacity='0.15'/%3E%3Crect x='10' y='6' width='4' height='6' fill='%23D4AF37' fill-opacity='0.15'/%3E%3C/pattern%3E%3Cpattern id='m3' width='24' height='30' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 0 4 v 12 h 4 v -8 h 8 v 16 h -8 v 4 h 16 v -24 h 4' fill='none' stroke='%23D4AF37' stroke-width='2' stroke-opacity='0.15'/%3E%3Crect x='6' y='12' width='4' height='8' fill='%23D4AF37' fill-opacity='0.15'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='120' height='30' fill='url(%23m1)'/%3E%3Crect y='30' width='120' height='30' fill='url(%23m2)'/%3E%3Crect y='60' width='120' height='30' fill='url(%23m3)'/%3E%3Cpath d='M0 0h120M0 30h120M0 60h120M0 90h120' fill='none' stroke='%23D4AF37' stroke-width='4' stroke-opacity='0.15'/%3E%3C/svg%3E");
            color: #2A5A3B;
          }

          .app-container {
            width: 100%;
            height: 100%;
            margin: 0 auto;
            position: relative;
            display: flex;
            flex-direction: column;
            overflow: hidden;
            /* Crea un nuevo contexto de posicionamiento para fixed */
            transform: translateZ(0);
          }

          /* En desktop (más de 600px), simulamos el celular y oscurecemos el fondo */
          @media (min-width: 600px) {
            .desktop-bg {
              background-color: #121212;
              background-image: none;
              display: flex;
              align-items: center;
              justify-content: center;
            }

            .app-container {
              max-width: 460px;
              height: 96vh;
              border-radius: 40px;
              border: 8px solid #1a1a1a;
              box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4);
              background-color: #FDF9F1;
              background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='90'%3E%3Cdefs%3E%3Cpattern id='m1' width='24' height='30' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 0 26 v -12 h 4 v 8 h 8 v -16 h -8 v -4 h 16 v 24 h 4' fill='none' stroke='%23D4AF37' stroke-width='2' stroke-opacity='0.15'/%3E%3Crect x='6' y='10' width='4' height='8' fill='%23D4AF37' fill-opacity='0.15'/%3E%3C/pattern%3E%3Cpattern id='m2' width='16' height='30' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 0 26 v -12 h 8 v 12 h 8' fill='none' stroke='%23D4AF37' stroke-width='2' stroke-opacity='0.15'/%3E%3Crect x='2' y='18' width='4' height='6' fill='%23D4AF37' fill-opacity='0.15'/%3E%3Crect x='10' y='6' width='4' height='6' fill='%23D4AF37' fill-opacity='0.15'/%3E%3C/pattern%3E%3Cpattern id='m3' width='24' height='30' patternUnits='userSpaceOnUse'%3E%3Cpath d='M 0 4 v 12 h 4 v -8 h 8 v 16 h -8 v 4 h 16 v -24 h 4' fill='none' stroke='%23D4AF37' stroke-width='2' stroke-opacity='0.15'/%3E%3Crect x='6' y='12' width='4' height='8' fill='%23D4AF37' fill-opacity='0.15'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='120' height='30' fill='url(%23m1)'/%3E%3Crect y='30' width='120' height='30' fill='url(%23m2)'/%3E%3Crect y='60' width='120' height='30' fill='url(%23m3)'/%3E%3Cpath d='M0 0h120M0 30h120M0 60h120M0 90h120' fill='none' stroke='%23D4AF37' stroke-width='4' stroke-opacity='0.15'/%3E%3C/svg%3E");
            }
            
            /* Notch del celular */
            .app-container::after {
              content: '';
              position: absolute;
              top: 0;
              left: 50%;
              transform: translateX(-50%);
              width: 120px;
              height: 18px;
              background: #1a1a1a;
              border-bottom-left-radius: 12px;
              border-bottom-right-radius: 12px;
              z-index: 100;
            }
          }

          .main-content {
            padding-top: 52px; /* Espacio para la barra superior de Izelitas */
            padding-bottom: 80px; /* Espacio para el Navbar */
          }

          @media (min-width: 768px) {
            .main-content {
              transition: margin 0.3s ease;
            }
          }

          /* Modo Enfoque Activo */
          body.timer-active .mobile-navbar,
          body.timer-active .izelitas-bar {
            display: none !important;
          }
          body.timer-active .main-content {
            padding-top: 0 !important;
            padding-bottom: 0 !important;
          }
        `}} />
      </body>
    </html >
  );
}