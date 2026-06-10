import { Request, Response } from "express";
import { getExams } from "../services/exams.service"

export async function getExamsController(req: Request, res: Response) {
  try {
    const noCache = req.query.nocache === "true";

    const exams = await getExams(noCache);

    return res.json(exams);
  } catch {
    return res.status(500).json({
      error: "Failed to fetch exams",
    });
  }
}