import { Request, Response } from "express";
import { getModules, getModule, getProjects, getProject } from "../services/modules.service";

export async function getModulesController(
  req: Request,
  res: Response
) {
  try {
    const data = await getModules();

    return res.json(data);
  } catch (err) {
    return res.status(500).json({
      error: "Failed to fetch modules",
    });
  }
}

export async function getModuleController(
  req: Request,
  res: Response
) {
  try {
    const moduleId = req.params.moduleId as string;

    if (!moduleId) {
      return res.status(400).json({
        error: "Missing moduleId",
      });
    }

    const data = await getModule(moduleId);

    return res.json(data);
  } catch (err) {
    return res.status(500).json({
      error: "Failed to fetch module",
    });
  }
}

export async function getModuleProjectsController(
  req: Request,
  res: Response
) {
  try {
    const moduleId = req.params.moduleId as string;

    if (!moduleId) {
      return res.status(400).json({
        error: "Missing moduleId",
      });
    }

    const data = await getProjects(moduleId);

    return res.json(data);
  } catch (err) {
    return res.status(500).json({
      error: "Failed to fetch module projects",
    });
  }
}

export async function getModuleProjectController(
  req: Request,
  res: Response
) {
  try {
    const moduleId = req.params.moduleId as string;
    const projectId = req.params.projectId as string;

    if (!moduleId) {
      return res.status(400).json({
        error: "Missing moduleId",
      });
    }

    if (!projectId) {
      return res.status(400).json({
        error: "Missing projectId",
      });
    }

    const data = await getProject(moduleId, projectId);

    return res.json(data);
  } catch (err) {
    return res.status(500).json({
      error: "Failed to fetch module project",
    });
  }
}