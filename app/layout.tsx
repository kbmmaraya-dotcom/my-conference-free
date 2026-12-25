import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title:"My Conference", description:"Private online video meetings", manifest:"/manifest.webmanifest" };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
