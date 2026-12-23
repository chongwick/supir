'use strict';

let regexp = /x/g;

regexp.lastIndex = -1;

assertTrue(regexp.test("axb"));
assertEquals(2, regexp.lastIndex);

regexp.lastIndex = -1;

assertEquals("x", regexp.exec("axb")[0]);
assertEquals(2, regexp.lastIndex);
