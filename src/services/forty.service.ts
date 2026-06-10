import axios from "axios";
import { getCookie } from "../auth/session";
import { cache } from "../utils/cache"
import { getAttendance } from "./attendance.service";
import { getLevel } from "./level.service";
import { getPosition } from "./position.service";

const PROGRAM_ID = "7d8b9579-ea54-4a33-b2e6-420dc4d3d7d2";

export function getRange(days: number) {
  const to = new Date();
  const from = new Date();
  from.setDate(to.getDate() - days);

  return {
    from: from.toISOString().split("T")[0],
    to: to.toISOString().split("T")[0],
  };
}

export async function callSWR_noCache(href: string) {
  try {
    const res = await axios.get("https://code.42.tech/api/swr", {
      params: { href },
      headers: {
        Cookie: getCookie(),
        Referer: "https://code.42.tech",
        Origin: "https://code.42.tech",
      },
    });

    const data = res.data;

    return data;
  } catch (err: any) {
    throw new Error(
      `SWR request failed for ${href} (${err?.response?.status || "unknown"})`
    );
  }
}

export async function callSWR(href: string) {
  const cacheKey = href;

  const cached = cache.get<any>(cacheKey);
  if (cached) return cached;

  return callSWR_noCache(href);
}

export async function searchUser(query: string) {
  const data = await callSWR(
    `/v1/learning/learners/search?query=${encodeURIComponent(query)}&hitsPerPage=20&page=1`
  );

  const user = data.learners[0];

  const [weekRange, monthRange, dayRange] = [
    getRange(7),
    getRange(30),
    getRange(1),
  ];

  try {
    const [level, position, weekRaw, monthRaw, dayRaw] = await Promise.all([
      getLevel(user.id),
      getPosition(user.id),
      getAttendance(user.id, weekRange),
      getAttendance(user.id, monthRange),
      getAttendance(user.id, dayRange),
    ]);

    return {
      ...user,
      position,
      level: level.level,
      xp: level.xp,
      attendance: {
        day: dayRaw.totalMinutes,
        week: weekRaw.totalMinutes,
        month: monthRaw.totalMinutes,
        details: {
          day: dayRaw,
          week: weekRaw,
          month: monthRaw,
        },
      },
    };
  } catch (err) {
    return {
      ...user,
      level: null,
      xp: null,
      attendance: null,
    };
  }
}