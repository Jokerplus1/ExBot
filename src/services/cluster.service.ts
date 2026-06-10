import { callSWR } from "./forty.service";

export async function getClusters() {
  const data = await callSWR(
    `/v1/clusters`
  );

  return data;
}

export async function getCluster(id: string) {
  const data = await callSWR(
    `/v1/clusters/${id}`
  );

  return data;
}