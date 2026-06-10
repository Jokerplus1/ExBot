import { Request, Response } from "express";
import { getActivities } from "../services/activities.service";

export async function getActivitiesController(
  req: Request,
  res: Response
) {
  try {
    const userId = req.params.id as string;

    if (!userId) {
      return res.status(400).json({
        error: "Missing userId",
      });
    }

    const data = await getActivities(userId);

    return res.json(data);
  } catch (err) {
    return res.status(500).json({
      error: "Failed to fetch activities",
    });
  }
}