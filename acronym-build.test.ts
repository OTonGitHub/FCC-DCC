import { assertEquals } from "@std/assert";
import buildAcronym from "./acronym-build.ts";

Deno.test(function fccTestOne() {
    assertEquals(buildAcronym("Search Engine Optimization"), "SEO")
})

Deno.test(function fccTestTwo() {
    assertEquals(buildAcronym("Frequently Asked Questions"), "FAQ")
})

Deno.test(function fccTestThree() {
    assertEquals(buildAcronym("National Aeronautics and Space Administration"), "NASA")
})

Deno.test(function fccTestFour() {
    assertEquals(buildAcronym("Federal Bureau of Investigation"), "FBI")
})

Deno.test(function fccTestFive() {
    assertEquals(buildAcronym("For your information"), "FYI")
})

Deno.test(function fccTestSix() {
    assertEquals(buildAcronym("By the way"), "BTW")
})

Deno.test(function fccTestSeven() {
    assertEquals(buildAcronym("An unstoppable herd of waddling penguins overtakes the icy mountains and sings happily"), "AUHWPOTIMSH")
})