import { Request, Response } from "express";
import { getAttendance } from "../services/attendance.service";

export async function getAttendanceController(req: Request, res: Response) {
  try {
    const userId = req.params.id as string;

    const from = req.query.from as string;
    const to = req.query.to as string;

    const data = await getAttendance(userId, {
      from,
      to,
    });

    return res.json(data);
  } catch (err) {
    return res.status(500).json({
      error: "Failed to fetch attendance",
    });
  }
}