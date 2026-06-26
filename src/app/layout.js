import "./globals.css";
import Header from "./Header";
import Footer from "./Footer";

export const metadata = {
   title: "Hanuma Vihari | Official Website & PowerPlay",
   description: "Explore the journey of Indian Test Cricketer Hanuma Vihari, featuring tactical cricket analysis, corporate speaking, and social support initiatives.",
};

export default function RootLayout({ children }) {
   return (
      <html lang="en">
         <body className="antialiased bg-slate-50 text-slate-800">
            <Header />
            <main className="min-h-screen pt-20">{children}</main>
            <Footer />
         </body>
      </html>
   );
}