import assert from 'node:assert/strict';
import { subjects, curriculumSources } from '../syllabus.js';
import { defaultState, validateBackup } from '../db.js';

const ids = subjects.map(subject => subject.id);
assert.deepEqual(ids, ['SCI', 'SST', 'MATH', 'IT', 'HINDI', 'ENG']);

const chapters = subjects.flatMap(subject => subject.groups.flatMap(group => group.chapters));
const topics = chapters.flatMap(chapter => Array.isArray(chapter) ? chapter[1] : (chapter.topics || []));
assert.ok(chapters.length >= 100, `Expected a substantial syllabus tree, got ${chapters.length} chapters`);
assert.ok(topics.length >= 250, `Expected a substantial set of checkpoints, got ${topics.length}`);

const math = subjects.find(subject => subject.id === 'MATH');
const realNumbers = math.groups.flatMap(group => group.chapters).find(chapter => (Array.isArray(chapter) ? chapter[0] : chapter.title) === 'Real Numbers');
const realNumberTopics = Array.isArray(realNumbers) ? realNumbers[1] : realNumbers.topics;
assert.ok(realNumberTopics.some(topic => topic.includes('Fundamental Theorem of Arithmetic')));
assert.ok(realNumberTopics.some(topic => topic.includes('√2')));
assert.ok(realNumberTopics.some(topic => topic.includes('√3')));
assert.ok(realNumberTopics.some(topic => topic.includes('√5')));
assert.ok(!realNumberTopics.some(topic => /Euclid.?s Division Lemma/i.test(topic)));

const initial = defaultState();
assert.equal(validateBackup(initial), null);
assert.ok(validateBackup({ schemaVersion: 99 })?.includes('Unsupported'));

const englishSource = curriculumSources.find(source => source.label.includes('English'));
assert.ok(englishSource?.note.includes('provisional'));

console.log(`Sanity checks passed: ${subjects.length} subjects, ${chapters.length} chapters, ${topics.length} topic checkpoints.`);
console.log('Math Real Numbers correction and backup schema checks passed.');
console.log('English source status explicitly identifies its provisional detailed list.');
