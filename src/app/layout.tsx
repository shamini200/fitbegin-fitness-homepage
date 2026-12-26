import type {Metadata} from "next";
import {Exo} from "next/font/google";
import "./globals.css";
const exo=Exo({subsets:["latin"]});
export const metadata:Metadata={title:"FITBEGIN | Fitness Club",description:"FITBEGIN fitness club homepage"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className={exo.className}>{children}</body></html>}
