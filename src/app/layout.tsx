import "./globals.css";
export const metadata = { title: "ParkingJustice Pro", description:"AI-assisted appeals for UK PCN & PPC"};
export default function RootLayout({ children }:{children:React.ReactNode}){
  return (<html lang="en"><body className="min-h-screen text-gray-900">{children}</body></html>);
}
