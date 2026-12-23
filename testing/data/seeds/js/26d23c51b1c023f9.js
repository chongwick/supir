var R = Array.of(() => { 'use strict'; return eval('1'); }, "hello_world");
assertEquals("hello_world", R[1]);
assertEquals(1, R[0]());
