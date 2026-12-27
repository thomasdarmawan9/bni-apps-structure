import { readdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const session = new URL('../sesi-01/', import.meta.url);
const variants = ['before', 'after'];

export async function findDemos() {
  const demos = new Map();

  for (const chapter of await readdir(session, { withFileTypes: true })) {
    if (!chapter.isDirectory()) continue;
    const chapterUrl = new URL(`${chapter.name}/`, session);

    for (const lesson of await readdir(chapterUrl, { withFileTypes: true })) {
      if (!lesson.isDirectory() || !lesson.name.startsWith('code-contoh-')) continue;
      const lessonUrl = new URL(`${lesson.name}/`, chapterUrl);
      const files = await readdir(lessonUrl);
      if (variants.every((variant) => files.includes(`${variant}.mjs`))) {
        const id = lesson.name.slice('code-contoh-'.length);
        if (demos.has(id)) throw new Error(`ID demo duplikat: ${id}`);
        demos.set(id, lessonUrl);
      }
    }
  }

  return demos;
}

export async function runDemo(demos, id, variant) {
  if (!demos.has(id) || !variants.includes(variant)) throw new Error(`Demo tidak dikenal: ${id} ${variant}`);
  const { run } = await import(new URL(`${variant}.mjs`, demos.get(id)));
  return run();
}

async function main([id = '--list', variant, ...extra]) {
  const demos = await findDemos();
  if (id === '--list' && !variant) {
    console.log([...demos.keys()].join('\n'));
    return;
  }
  if (extra.length || (variant && !variants.includes(variant)) || (id !== '--all' && !demos.has(id))) {
    throw new Error('Gunakan npm run demo -- --list, --all, atau <id> [before|after].');
  }
  for (const name of id === '--all' ? demos.keys() : [id]) {
    for (const version of variant ? [variant] : variants) {
      console.log(`\n${name} / ${version}`);
      console.log(JSON.stringify(await runDemo(demos, name, version), null, 2));
    }
  }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  try {
    await main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
