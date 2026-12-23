import type {Metadata} from "next";
import "./globals.css";
import {Header} from "@/components/layout/header";
import {Footer} from "@/components/layout/footer";
import {SITE_CONFIG} from "@/config/site";
export const metadata:Metadata={metadataBase:new URL(SITE_CONFIG.website),title:{default:"PROCUT Engineering | Customised To Fit Your Requirements",template:"%s | PROCUT Engineering"},description:SITE_CONFIG.shortDescription,openGraph:{type:"website",locale:"en_ZW",siteName:SITE_CONFIG.companyName,title:"PROCUT Engineering | Customised To Fit Your Requirements",description:SITE_CONFIG.shortDescription}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/><main>{children}</main><Footer/></body></html>}
