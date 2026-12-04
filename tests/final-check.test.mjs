import { test } from 'node:test';
import assert from 'node:assert/strict';
import { studentFolders, capabilityPages, hasFolder } from '../site/final-check.mjs';

const base = 'https://aidan-labs.github.io/minnesota-corn-soybean-storage';

test('capability/ subfolder is used when the root index is the data page', () => {
  const paths = ['students/aidan/index.html', 'students/aidan/capability/index.html', 'students/aidan/ai-log.md'];
  assert.deepEqual(capabilityPages(paths, base), [
    { name: 'aidan', layout: 'capability', url: base + '/students/aidan/capability/' },
  ]);
});

test('root index is used when there is no capability/ subfolder', () => {
  assert.deepEqual(capabilityPages(['students/pat-lee/index.html'], base + '/'), [
    { name: 'pat-lee', layout: 'root', url: base + '/students/pat-lee/' },
  ]);
});

test('a folder with neither page is reported as missing', () => {
  assert.deepEqual(capabilityPages(['students/sam/ai-log.md'], base), [
    { name: 'sam', layout: 'missing', url: base + '/students/sam/' },
  ]);
});

test('teams can mix layouts', () => {
  const paths = ['students/a/capability/index.html', 'students/a/index.html', 'students/b/index.html'];
  assert.deepEqual(capabilityPages(paths, base).map(p => p.layout), ['capability', 'root']);
});

test('template folders and files directly under students/ are ignored', () => {
  assert.deepEqual(studentFolders(['students/_template/index.html', 'students/readme.md', 'students/b/x.md']), ['b']);
});

test('names are URL-encoded in links', () => {
  assert.equal(capabilityPages(['students/jo ann/index.html'], base)[0].url, base + '/students/jo%20ann/');
});

test('pitch folder detection', () => {
  assert.equal(hasFolder(['pitch/README.md'], 'pitch'), true);
  assert.equal(hasFolder(['pitch'], 'pitch'), true);
  assert.equal(hasFolder(['pitches/README.md'], 'pitch'), false);
});
