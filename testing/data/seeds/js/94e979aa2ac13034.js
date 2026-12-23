var f = function y() { return typeof y; };
assertEquals("function", f());


f = function y() { return eval('typeof y'); };
assertEquals("function", f());


f = function y() { y = 3; return typeof y; };
assertEquals("function", f());


f = function y() { y += 3; return typeof y; };
assertEquals("function", f());


f = function y() { y &= y; return typeof y; };
assertEquals("function", f());


f = function y() { y = 3; return eval('typeof y'); }
assertEquals("function", f());


f = function y() { var y = 3; return typeof y; }
assertEquals("number", f());


f = function y() { var y = 3; return eval('typeof y'); }
assertEquals("number", f());


f = function y() { eval('y = 3'); return typeof y; }
assertEquals("function", f());


f = function y() { eval('y = 3'); return eval('typeof y'); }
assertEquals("function", f());


f = function y() { eval('var y = 3'); return typeof y; }
assertEquals("number", f());


f = function y() { eval('var y = 3'); return eval('typeof y'); }
assertEquals("number", f());
