import { loadCookies } from "./loadCookies";

let cookieHeader: string;

const cookiesToHeader = (cookies: any[]) =>
  cookies.map(c => `${c.name}=${c.value}`).join("; ");

export function initSession() {
  const cookies = loadCookies();
  cookieHeader = cookiesToHeader(cookies);
}

export function getCookie() {
  return cookieHeader;
}