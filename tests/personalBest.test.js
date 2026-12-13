const personalBest = require('../src/services/personalBest');

test('returns the heaviest weight', () => {
  expect(personalBest([{ weight: 40 }, { weight: 60 }])).toBe(60);
});

test('returns 0 when there are no sets', () => {
  expect(personalBest([])).toBe(0);
});