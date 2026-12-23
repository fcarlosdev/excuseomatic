const { test } = require('node:test');
const assert = require('node:assert');
const { excuses, getRandomExcuse } = require('./script.js');

test('excuses is a non-empty array', () => {
    assert.ok(Array.isArray(excuses));
    assert.ok(excuses.length > 0);
});

test('all excuses are strings', () => {
    for (const excuse of excuses) {
        assert.strictEqual(typeof excuse, 'string');
    }
});

test('getRandomExcuse returns an excuse from the array', () => {
    const excuse = getRandomExcuse();
    assert.ok(excuses.includes(excuse));
});

test('getRandomExcuse returns a string', () => {
    assert.strictEqual(typeof getRandomExcuse(), 'string');
});