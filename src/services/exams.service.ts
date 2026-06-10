import { callSWR, callSWR_noCache } from "./forty.service";

export async function getExams(noCache = false) {
  if (noCache) {
    return await callSWR(
      `/v1/learning/published-exam-sessions`
    );
  }

  const data = await callSWR_noCache(
    `/v1/learning/published-exam-sessions`
  );

  return data;
}