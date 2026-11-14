// Сборка статики: копирует файлы сайта в dist/
import { cp, rm, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const ITEMS = ['index.html', 'img', 'fonts', 'robots.txt'];

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });

for (const item of ITEMS) {
  if (!existsSync(item)) {
    console.log('пропуск:', item);
    continue;
  }
  await cp(item, `dist/${item}`, { recursive: true });
  console.log('скопировано:', item);
}

console.log('готово: dist/');
