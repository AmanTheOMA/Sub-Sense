import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./fanta.css";
import Head from "./Head";
import Link from "next/link";
import GoTo from "@/components/GoTo";
import AuthProvider from "@/context/AuthContext";

export const metadata = {
  title: "Sub Sense · Track Subscriptions | Save Money",
  description: "Track Subscriptions | Save Money",
};

export default function RootLayout({ children }) {
  const header = (
    <header>
      <div>
        <Link href={"/"} style={{ textDecoration: "none" }}>
          <h1 className="text-gradient">SubSense</h1>
        </Link>
        <p>Track Subscriptions - Save Money</p>
      </div>
      <GoTo />
    </header>
  );
  const footer = (
    <footer>
      <div className="hard-line" />
      <div className="footer-content">
        <div>
          <div>
            <h4>SubSense</h4>
            <p>|</p>
            <button disabled>Install app</button>
          </div>
          <p className="copyright">
            © Copyright 2025, Ahmad Aman.
            <br />
            All rights reserved.
          </p>
          <p className="copyright">
            <b> Created using NextJS | ReactJS | FantaCSS | Firebase </b>
          </p>
        </div>
        <div>
          <p>
            Facing issues? <a href="#">Get help</a>
          </p>
          <p>
            Suggestions for improvement? <a href="#">Share feedback</a>
          </p>
          <div>
            <Link href={"/privacy"}>Privacy Policy</Link>
            <Link href={"/tos"}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
  return (
    <html lang="en">
      <Head />
      <body>
        <AuthProvider>
          {header}
          <div className="full-line" />
          <main>{children}</main>
          {footer}
        </AuthProvider>
      </body>
    </html>
  );
}
