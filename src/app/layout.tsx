import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Солонгын Домог ХХК | AICA Japan", description: "Японы AICA брэндийн Монгол дахь албан ёсны дистрибьютер. JOLYPATE болон гоёлын өнгөлгөөний материал.", keywords: ["Солонгын Домог", "AICA", "JOLYPATE", "чулуун будаг", "гоёлын өнгөлгөө"] };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="mn"><body>{children}</body></html>; }
