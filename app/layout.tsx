import "./globals.css";
export const metadata = { title: "FitForge | Personal fitness dashboard", description: "Fitness that fits your working life." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }