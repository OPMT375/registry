// Pure helpers for the directory's final-project check, shared by the page and the tests.

// Student folders are students/<name>/ (lowercase students/, folders starting with _ are templates).
export function studentFolders(paths) {
  const names = new Set();
  for (const p of paths) {
    const m = /^students\/([^/]+)\//.exec(p);
    if (m && !m[1].startsWith('_')) names.add(m[1]);
  }
  return [...names].sort();
}

// Where each student's capability page lives. Teams use one of two layouts:
//   students/<name>/capability/index.html  (data page stays at students/<name>/index.html)
//   students/<name>/index.html             (capability page is the folder's own index)
// The capability/ subfolder wins when both exist, because then the root index is the data page.
export function capabilityPages(paths, base) {
  const have = new Set(paths);
  const root = String(base || '').replace(/\/?$/, '/');
  return studentFolders(paths).map(name => {
    const folder = 'students/' + name + '/';
    const url = root + 'students/' + encodeURIComponent(name) + '/';
    if (have.has(folder + 'capability/index.html')) return { name, layout: 'capability', url: url + 'capability/' };
    if (have.has(folder + 'index.html')) return { name, layout: 'root', url };
    return { name, layout: 'missing', url };
  });
}

export function hasFolder(paths, folder) {
  const prefix = folder.replace(/\/?$/, '/');
  return paths.some(p => p === folder.replace(/\/$/, '') || p.startsWith(prefix));
}
