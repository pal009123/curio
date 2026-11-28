import { courses } from './courses.ts';

export type Progress = Record<string, string[]>;

export function parseProgress(serialized: string | null): Progress {
  const raw: unknown = JSON.parse(serialized ?? '{}');
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const clean: Progress = {};
  for (const course of courses) {
    const value = (raw as Record<string, unknown>)[course.id];
    if (Array.isArray(value)) {
      clean[course.id] = [...new Set(value.filter((id): id is string =>
        typeof id === 'string' && course.lessons.some(lesson => lesson.id === id),
      ))];
    }
  }
  return clean;
}
