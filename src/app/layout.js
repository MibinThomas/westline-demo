import { Bricolage_Grotesque, Manrope } from "next/font/google";
import LoaderProvider from "@/src/components/common/loader/LoaderProvider";
import LayoutWrapper from "./LayoutWrapper";
import "@/styles/globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage-grotesque",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "#1 Interior Fit Out Companies in UAE | Westline Technical",
  description:
    " Your trusted partner for sea, air, and land freight, contract logistics, and customs services — delivering efficiency worldwide.",
  authors: [{ name: "Webeyecraft Technologies Pvt. Ltd" }],
  publisher: "Westline Technical Service llc  ",
  alternates: {
    canonical: "https://westlinets.com",
  },
  keywords: [
    "interior fit out company in dubai",
    "best fit out company in dubai",
    "interior fit out companies in uae",
    "fit out companies in dubai",
    "fit out companies in uae",
    "interior designing company in uae",
    "interior designing company in dubai",
    "interior design",
    "painting services dubai",
    "best interior design firms in dubai",
    "custom joinery services dubai",
    "custom home furnishing dubai",
    "home interior",
    "home styling",
    "interior company",
    "top interior design company in Dubai",
    "commercial interior design services in UAE",
    "interior design services",
    "best interior design",
    "interior design dubai",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="icon"
          type="image/png"
          href="/assets/favicon/favicon-96x96.png"
          sizes="96x96"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/assets/favicon/apple-touch-icon.png"
        />
        <meta name="apple-mobile-web-app-title" content="MyWebSite" />
        <link rel="manifest" href="/assets/favicon/site.webmanifest" />
      </head>
      <body
        className={`${bricolage.variable} ${manrope.variable} antialiased`}
        suppressHydrationWarning
      >
        <LoaderProvider>
          <LayoutWrapper>{children}</LayoutWrapper>
        </LoaderProvider>
      </body>
    </html>
  );
}
