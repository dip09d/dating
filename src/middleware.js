import { NextResponse } from "next/server";


const locales = ["en", "ar"];
const defaultLocale = "en";

export function middleware(req) {
  const { pathname, search } = req.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return;
  }

  const pathSegments = pathname.split("/").filter(Boolean);
  const pathLocale = pathSegments[0];


  if (locales.includes(pathLocale)) {
    return NextResponse.next();
  }
  const cookieLocale = req.cookies.get("defaultLocale")?.value;

  const localeToUse = locales.includes(cookieLocale) ? cookieLocale : defaultLocale;

  const newUrl = new URL(`/${localeToUse}${pathname}${search}`, req.url);

  return NextResponse.redirect(newUrl);
}
