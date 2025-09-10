import { assertEquals } from "@std/assert";
import { add } from "./roman-nums.ts";

Deno.test(function addTest() {
  assertEquals(add(2, 3), 5);
});
