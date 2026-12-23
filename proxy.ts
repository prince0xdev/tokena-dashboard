import { NextResponse, type NextRequest } from "next/server";
import { isLang, LANG_COOKIE, withoutLang, type Lang } from "@/lib/i18n/lang";
import { tidyPath } from "@/lib/routes";

/** The visitor's choice, else the first language of the browser that the site speaks. */
function langOf(request: NextRequest): Lang {
  const chosen = request.cookies.get(LANG_COOKIE)?.value;
  if (isLang(chosen)) return chosen;
  const wanted = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((part) => {
      const [tag, weight] = part.trim().toLowerCase().split(";q=");
      return { lang: tag.split("-")[0], weight: weight ? Number(weight) : 1 };
    })
    .sort((a, b) => b.weight - a.weight);
  return wanted.map(({ lang }) => lang).find(isLang) ?? "en";
}

/** /card shows app/[lang]/.../card in the visitor's language. A link to /fr/card also chooses French. */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const tidy = tidyPath(url.pathname);
  if (tidy !== url.pathname) {
    url.pathname = tidy;
    return NextResponse.redirect(url, 308);
  }
  const first = url.pathname.split("/")[1];
  if (isLang(first)) {
    url.pathname = withoutLang(url.pathname);
    const response = NextResponse.redirect(url);
    response.cookies.set(LANG_COOKIE, first, { path: "/", maxAge: 31_536_000, sameSite: "lax" });
    return response;
  }
  url.pathname = `/${langOf(request)}${url.pathname === "/" ? "" : url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = { matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"] };
