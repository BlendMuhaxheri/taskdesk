import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sidebarOf, updateProject } from '../web/sidesort.ts';
import { projectInstructions } from './projectcontext.ts';

test('project settings survive a round trip and only the original owner supplies instructions', () => {
  const before = sidebarOf({ folders: ['Launch'], taskFolders: { task: 'Launch' } });
  const id = before.projects[0].id;
  const settings = sidebarOf(updateProject(before, id, ' ~/Source/launch ', ' Run the targeted tests. '));
  assert.deepEqual(settings.projects[0], { id, name: 'Launch', cwd: '~/Source/launch', instructions: 'Run the targeted tests.' });
  assert.deepEqual(settings.taskProjects, before.taskProjects);

  const task = { owner: 'alice', project: { id, owner: 'alice' } };
  const load = (owner: string | null) => {
    assert.equal(owner, 'alice');
    return settings;
  };
  assert.match(projectInstructions(task, load), /Project instructions\nRun the targeted tests\./);
  assert.equal(projectInstructions({ ...task, owner: 'bob' }, load), '');
  assert.equal(projectInstructions({ ...task, incognito: true }, () => assert.fail('must not load project settings')), '');
  assert.equal(projectInstructions(task, () => sidebarOf(null)), '');
});
