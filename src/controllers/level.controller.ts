import { Request, Response } from "express";
import { getLevel } from "../services/level.service";

export async function getLevelController(req: Request, res: Response) {
  try {
    const id = req.params.id as string;

    if (!id) {
      return res.status(400).json({
        error: "Missing user id",
      });
    }

    const level = await getLevel(id);

    return res.json(level);
  } catch (err) {
    return res.status(500).json({
      error: "Failed to fetch level",
    });
  }
}