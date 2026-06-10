import { callSWR } from "./forty.service";

const PROGRAM_ID =
    "7d8b9579-ea54-4a33-b2e6-420dc4d3d7d2";

export async function getActivities(userId: string) {
    const data = await callSWR(
        `/v1/learning/learners/${userId}/program-sessions/${PROGRAM_ID}/activities-history`
    );

    const activities = data.activities ?? [];

    const attempts = activities.filter(
        (a: any) => a.type === "attempt"
    );

    const exams = activities.filter(
        (a: any) => a.type === "exam"
    );

    const successAttempts = attempts.filter(
        (a: any) => a.metadata.status === "SUCCESSFUL"
    );

    const inProgressAttempts = attempts.filter(
        (a: any) => a.metadata.status === "IN_PROGRESS"
    );

    const projects = attempts.map((a: any) => ({
        id: a.metadata.projectId,
        name: a.metadata.projectName,
        status: a.metadata.status,
        attempts: a.metadata.numberOfAttempts,
        date: a.dateTime,
    }));

    return {
        totalActivities: activities.length,

        stats: {
            attempts: attempts.length,
            exams: exams.length,
            successAttempts: successAttempts.length,
            inProgressAttempts: inProgressAttempts.length,
        },

        exams: exams.map((e: any) => ({
            name: e.metadata.examName,
            score: e.metadata.score,
            status: e.metadata.status,
            date: e.dateTime,
        })),

        projects,
    };
}