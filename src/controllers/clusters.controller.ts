import { Request, Response } from "express";
import { getClusters, getCluster } from "../services/cluster.service";

export async function getClustersController(req: Request, res: Response) {
  try {
    const clusters = await getClusters();

    return res.json(clusters);
  } catch (err) {
    return res.status(500).json({
      error: "Failed to fetch clusters",
    });
  }
}

export async function getClusterController(req: Request, res: Response) {
  try {
    const id = req.params.id as string;

    if (!id) {
      return res.status(400).json({
        error: "Missing user id",
      });
    }

    const map = await getCluster(id);

    return res.json(map);
  } catch (err) {
    return res.status(500).json({
      error: "Failed to fetch clusters map",
    });
  }
}