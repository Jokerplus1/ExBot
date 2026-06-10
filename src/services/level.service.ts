import { callSWR } from "./forty.service";

const PROGRAM_ID =
  "7d8b9579-ea54-4a33-b2e6-420dc4d3d7d2";

export async function getLevel(userId: string) {
  const data = await callSWR(
    `/v1/learning/learners/${userId}/program-sessions/${PROGRAM_ID}/level`
  );

  const raw = data.level;

  return {
    level: Math.floor(raw),
    xp: Math.round((raw % 1) * 100),
  };
}