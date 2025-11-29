const { addNumbers } = require('../../src/utils/math');

test('adds numbers correctly', () => {

  expect(addNumbers(2, 3)).toBe(5);

});