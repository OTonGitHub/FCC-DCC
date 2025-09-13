// roman-nums.ts
const RNUMAP = {
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1e3
};

function parseRomanNumeralDumb(rNumeral) {
  const numArray = Array.from(rNumeral.toUpperCase(), (rNum) => RNUMAP[rNum]);
  let previous = numArray[0], tally = numArray[0], sum = 0;

  if (numArray.length === 1) return tally;
  numArray.slice(1).forEach((current) => {
    if (current === previous) {
      tally += current;
    } else if (current > previous) {
      sum = sum + current - tally;
      tally = 0;
    } else {
      sum += tally;
      tally = current;
    }
    previous = current;
  });

  sum += tally;
  return sum;
}

export {
  parseRomanNumeralDumb
};
