import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {title:"Credit Card Tracker",description:"Track card spending, reserved money, billing cycles, and payments in one calm dashboard.",icons:{icon:"/favicon.svg"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
