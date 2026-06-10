import { Request, Response } from "express";
import { searchUser } from "../services/forty.service";

export async function searchUserController(req: Request, res: Response) {
  try {
    const id = req.params.id as string;

    if (!id) {
      return res.status(400).json({
        error: "Missing id parameter",
      });
    }

    const user = await searchUser(id);

    return res.json(user);
  } catch (err) {
    return res.status(500).json({
      error: "Failed to fetch user",
    });
  }
}