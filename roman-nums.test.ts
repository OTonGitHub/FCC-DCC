import { assertEquals } from '@std/assert';
import { parseRomanNumeralDumb } from './roman-nums.ts';


Deno.test(function fccTestOne() {
  assertEquals(parseRomanNumeralDumb('III'), 3);
});

Deno.test(function fccTestTwo() {
  assertEquals(parseRomanNumeralDumb('IV'), 4);
});

Deno.test(function fccTestThree() {
  assertEquals(parseRomanNumeralDumb('XXVI'), 26);
});

Deno.test(function fccTestFour() {
  assertEquals(parseRomanNumeralDumb('XCIX'), 99);
});

Deno.test(function fccTestFive() {
  assertEquals(parseRomanNumeralDumb('CDLX'), 460);
});

Deno.test(function fccTestSix() {
  assertEquals(parseRomanNumeralDumb('DIV'), 504);
});

Deno.test(function fccTestSeven() {
  assertEquals(parseRomanNumeralDumb('MMXXV'), 2025);
});

Deno.test(function whenBiggerTallyInfrontOf() {
  assertEquals(parseRomanNumeralDumb('IIIIIIV'), -1);
});
