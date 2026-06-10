import { Request, Response } from "express";
import { getPosition } from "../services/position.service";

export async function getPositionController(req: Request, res: Response) {
  try {
    const id = req.params.id as string;

    if (!id) {
      return res.status(400).json({
        error: "Missing user id",
      });
    }

    const position = await getPosition(id);

    if (position == null) {
      return res.status(404).json({
        error: "User not found in any cluster",
      });
    }

    return res.json(position);
  } catch (err) {
    return res.status(500).json({
      error: "Failed to fetch position",
    });
  }
}