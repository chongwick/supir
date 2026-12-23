assertEquals(200, (function f() { eval("var f = 100"); f = 200; return f })());
