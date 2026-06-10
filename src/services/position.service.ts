import { getClusters, getCluster } from "./cluster.service";
import { cache } from "../utils/cache";

const TTL = 1000 * 60 * 5; // 5 min

export async function getPosition(userId: string) {
  const cacheKey = `position:${userId}`;

  const cached = cache.get(cacheKey);
  if (cached) return cached;

  const clusters = await getClusters();

  for (let i = 0; i < clusters.length; i++) {
    const cluster = clusters[i];

    const data = await getCluster(cluster.id);
    const map = data.map;

    let result = null;
    for (let row = 0; row < map.length; row++) {
      for (let col = 0; col < map[row].length; col++) {
        const cell = map[row][col];

        if (cell.type === "WORKSTATION" && cell.user?.id === userId) {
          result = {
            cluster: cluster.name,
            workstation: cell.name,
            row,
            col,
          };

          cache.set(cacheKey, result, TTL);
          return result;
        }
      }
    }
  }

  cache.set(cacheKey, null, TTL);
  return null;
}