// import "../globals.css";
import Script from "next/script";
import { Metadata } from "next";
import { ToastProvider } from "@/context/toastContext/toastContext";
import { AuthProvider } from "@/context/authContext/authContext";

export const metadata = {
  title: "Free Classifieds Ads UAE - dbizle.com",
  description: "Dbizle Post Free Classified Ads online, Search Free Classifieds Ads for Mobiles, Cars, Jobs, Apartments, Accomodation rental, Pets, Courses, Laptops, Computers ",
};

export default async function RootLayout({ children, params }) {
  const { locale } = await params || 'en';
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html lang="en" dir={dir} data-bs-theme="light">
      <head>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossOrigin="anonymous"></link>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css"></link>
        {/* <link rel="stylesheet" href="/assets/css/global.ltr.css" /> */}
        {/* <link rel="stylesheet" href={`/assets/css/style_${locale || en}.css`} /> */}
        <link href="/assets/css/material-icons.css" type="text/css" rel="stylesheet" />
        <link type="text/css" rel="stylesheet" href="/assets/css/fontawesome-all.min.css" media="screen,projection" />
        <link rel="stylesheet" href="/assets/css/material-design-iconic-font.min.css" />

        <link type="text/css" rel="stylesheet" href="/assets/css/themestyle.css" media="screen,projection" />

        <link type="text/css" id="app-style-bootstrap" rel="stylesheet" href="/assets/css/bootstrap-ltr.css" media="screen,projection" />


        <link type="text/css" id="app-style-main" rel="stylesheet" href="/assets/css/style-ltr.css" media="screen,projection" />
        <link type="text/css" rel="stylesheet" href="/assets/css/style.css" media="screen,projection" />


        <link type="text/css" rel="stylesheet" href="/assets/css/lightbox.css" media="screen,projection" />
        <link type="text/css" rel="stylesheet" href="/assets/css/colors.css" media="screen,projection" />
        <link href="/assets/images/logo-sm.png" type="image/icon" rel="icon" />

      </head>
      <body id="wrapper">
        <AuthProvider>
          <ToastProvider>
            {children}
          </ToastProvider>
        </AuthProvider>
      </body>
      <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossOrigin="anonymous"></Script>
    </html>
  );
}
