import fs from "fs";

export function loadCookies() {
  const raw = fs.readFileSync("src/auth/cookies.json", "utf-8");
  return JSON.parse(raw);
}