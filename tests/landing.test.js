import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { places } from '../src/data.js';
import { showcaseProjects } from '../src/landing.js';

test('滚动主页展台覆盖全部四个交互项目并保留本站自述项', () => {
  const ids = showcaseProjects.map(p => p.id);
  for (const place of places) assert.ok(ids.includes(place.id), `缺少项目 ${place.id}`);
  assert.ok(ids.includes('site'));
  assert.equal(showcaseProjects.length, places.length + 1);
});

test('滚动主页展台引用的展示图片全部存在于 public 目录', () => {
  for (const p of showcaseProjects) {
    if (!p.img) continue;
    const localPath = 'public/' + p.img.replace(/^\.\//, '');
    assert.ok(existsSync(localPath), `缺少图片资源 ${localPath}`);
  }
});
