import { Geist, Geist_Mono } from "next/font/google";
import "../index.css";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import ScrollProgress from "../Components/ScrollProgress";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata = {
  title: {
    default: "Victor Idowu — Full-stack developer",
    template: "%s · Victor Idowu",
  },
  description:
    "Full-stack developer in Lagos with 4+ years building production web apps for banking, fintech and marketplace clients.",
  icons: { icon: "/logo512.jpg" },
};

export const viewport = { themeColor: "#09090b" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body>
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_-10%,rgba(134,227,154,0.08),transparent)]"
        />
        <ScrollProgress />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
