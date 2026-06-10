import { callSWR, callSWR_noCache } from "./forty.service";

async function getPDF(subjectId: string) {
    const data = await callSWR_noCache(
        `/v1/pedagogical-content/projects/${subjectId}/subject?language=en`
    );

    return { url: data.downloadUrl };
}

export async function getModules() {
    const list = [
        "a8cfa189-3f92-4c5e-af86-1304bf257841",
        "7ccc7056-93fc-4174-afac-e881d9783624",
        "f793ba7d-d0d7-4bc4-b599-6ff4281e9bfb",
        "d8f2d3f5-3cfc-4bc0-960f-7b8025a6999a",
        "362534a6-faf7-4ced-b0e4-7090a08310ae",
        "63dabb81-25e5-4563-8618-ec1aec451326",
        "70ade3b6-e75d-4fc1-ac3f-84e1d47b9a4e"
    ];

    let modules = [];
    for (const id of list) {
        let module = await await callSWR(
            `/v1/learning/modules/${id}`
        );
        modules.push({
            id: id,
            name: module.name,
            description: module.abstract
        });
    }

    return modules;
}

export async function getModule(moduleId: string) {
    const data = await callSWR(
        `/v1/learning/modules/${moduleId}`
    );

    let skills = [];
    for (let i = 0; i < data.skills.length; i++) {
        let skill = data.skills[i];
        skills.push(skill.name);
    }

    let projects = [];
    for (let i = 0; i < data.projects.length; i++) {
        let project = data.projects[i];
        projects.push({
            id: project.id,
            name: project.name,
            description: project.abstract,
        });
    }

    return {
        id: data.id,
        name: data.name,
        description: data.abstract,
        skills: skills,
        projects: projects
    };
}

export async function getProjects(moduleId: string) {
    const module = await getModule(moduleId);

    if (!module?.projects) return [];

    return module.projects.map((project: any) => ({
        id: project.id,
        name: project.name,
        description: project.abstract,
    }));
}

export async function getProject(moduleId: string, projectId: string) {
    const data = await callSWR(
        `/v1/learning/projects/${projectId}`
    );

    const pdf = await getPDF(data.id);

    let skills = [];
    for (let i = 0; i < data.skills.length; i++) {
        let skill = data.skills[i];
        skills.push(skill.name);
    }

    let team = undefined;
    if (data.team) {
        team = {
            min: data.team.minParticipants,
            max: data.team.maxParticipants
        };
    }

    let review = 0;
    let moulinette = false;
    for (let i = 0; i < data.evaluationMethods.length; i++) {
        let str = data.evaluationMethods[i];
        if (str == "ONE_ON_ONE_SYNCHRONOUS_ON_SITE_REVIEW")
            review++;

        if (str == "MOULINETTE")
            moulinette = true;
    }

    return {
        id: data.id,
        name: data.name,
        description: data.abstract,
        type: data.team == null ? "individual" : "team",
        review: review == 0 ? undefined : review,
        moulinette: moulinette,
        team: team,
        subject: pdf.url,
        skills: skills,
    };
}