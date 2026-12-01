import "aos/dist/aos.css";
import "../index.css";
import AosInit from "../Components/AosInit";
import Header from "../Components/Header";
import Nav from "../Components/Nav";
import Footer from "../Components/Footer";

export const metadata = {
  title: "Victor Idowu",
  description: "Victor Idowu, frontend developer. Projects, experience and contact.",
  icons: { icon: "/logo512.jpg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AosInit />
        <main className="text-primary-100 font-body">
          <main className="my-0 mx-auto max-w-[1000px] px-4 sm:px-6 xl:px-0">
            <Header />
            {children}
            <Nav />
          </main>
          <Footer />
        </main>
      </body>
    </html>
  );
}
