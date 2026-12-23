"use strict";
var x = 1;
var g = eval("var y = 100; function h(s) { if (s) x = s; return x+y; }; h");

assertEquals(101, g());
assertEquals(102, g(2));
assertEquals(102, g(2));
