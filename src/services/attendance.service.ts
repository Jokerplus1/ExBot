import { callSWR } from "./forty.service";

type Range = {
  from: string;
  to: string;
};

type AttendanceDay = {
  date: string;
  minutes: number;
};

export async function getAttendance(userId: string, range: Range) {
    const data = await callSWR(
        `/v1/learning/attendances/${userId}?from=${range.from}&to=${range.to}&groupByDays=1&timezone=Europe%2FParis&useCache=false`
    );

    const intervals: AttendanceDay[] = data.intervals ?? [];

    const filtered = intervals.filter(d => d.minutes > 0);

    const total = intervals.reduce((a, b) => a + (b.minutes || 0), 0);

    const activeDays = filtered.length;

    const bestDay = filtered.length
        ? filtered.reduce((max, d) => (d.minutes > max.minutes ? d : max))
        : null;

    const average = intervals.length ? total / intervals.length : 0;

    return {
        totalMinutes: total,
        activeDays,
        averagePerDay: Number(average.toFixed(2)),
        bestDay: bestDay
            ? {
                date: bestDay.date,
                minutes: bestDay.minutes,
            }
            : null,

        days: filtered.map(d => ({
            date: d.date,
            minutes: d.minutes,
        })),
    };
}