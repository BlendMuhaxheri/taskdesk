// A chat can load project instructions only while it belongs to the owner who chose the project.
import type { Sidebar } from '../web/api.ts';
import type { Task } from './store.ts';

export function projectInstructions(
  task: Pick<Task, 'incognito' | 'owner' | 'project'>,
  sidebarFor: (owner: string | null) => Sidebar,
): string {
  const owner = task.owner ?? null;
  const binding = task.project;
  if (task.incognito || !binding || binding.owner !== owner) return '';
  const project = sidebarFor(owner).projects.find((p) => p.id === binding.id);
  return project?.instructions ? `\n\n## Project instructions\n${project.instructions}\n` : '';
}
