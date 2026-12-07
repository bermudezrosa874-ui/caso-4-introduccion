import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

async function loadTypeScript(relativePath) {
  const source = await readFile(new URL(relativePath, import.meta.url), 'utf8');
  const javascript = ts.transpile(source, { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 });
  return import(`data:text/javascript;base64,${Buffer.from(javascript).toString('base64')}`);
}

const { story } = await loadTypeScript('../src/data/story.ts');
assert.equal(story.introParagraphs.length, 4, 'caso C: cuatro párrafos introductorios');
assert.equal(story.chapters.length, 7, 'caso C: siete capítulos');
assert.deepEqual(story.chapters.map(chapter => chapter.paragraphs.length), [5, 7, 8, 13, 7, 7, 16], 'caso C: los párrafos se conservan en cada capítulo');
assert.ok(story.chapters.every(chapter => chapter.title && chapter.paragraphs.every(paragraph => paragraph.trim().length > 0)), 'caso C: no hay apartados vacíos');
assert.ok(story.chapters[3].paragraphs.includes('«Tú puedes dar más de lo que ya das».'));
assert.ok(story.chapters[3].paragraphs.includes('«Me gusta lo complicado, me atrae lo difícil y me enamoro de lo imposible».'));
assert.ok(story.chapters[6].paragraphs.some(paragraph => paragraph.includes('más terca que una mula')));
assert.match(story.introParagraphs[3], /tercera persona cuyo nombre prefiero reservar/);
assert.equal(story.closingQuote.startsWith('Algún día estaré frente a un aula'), true);
assert.equal(story.author, 'Rosalinda Bermúdez Urbay');
assert.equal(story.authorSubtitle, 'Estudiante de Licenciatura en Matemáticas.');
console.log('Caso C: introducción, siete capítulos, frases destacadas, privacidad y cierre — correcto.');

const { resources } = await loadTypeScript('../src/data/content.ts');
assert.equal(resources.length, 6, 'caso B: seis recursos');
assert.deepEqual(resources.map(item => item.tone), ['pink', 'mint', 'pink', 'mint', 'pink', 'mint']);
assert.ok(resources.every(item => item.title && item.text && item.icon));
console.log('Caso B: seis recursos completos con alternancia rosa y menta — correcto.');
