var o = {};
var p = {};
p.__defineGetter__('x', function(){});
p.__defineGetter__(0, function(){});
o.__proto__ = p;

assertDoesNotThrow("o.x = 42");
assertDoesNotThrow("o[0] = 42");

assertThrows(function() { 'use strict'; o.x = 42; });
assertThrows(function() { 'use strict'; o[0] = 42; });

function f() {
  with(o) {
    x = 42;
  }
}

assertDoesNotThrow(f);

__proto__ = p;
function g() {
  eval('1');
  x = 42;
}

function g_strict() {
  'use strict';
  eval('1');
  x = 42;
}

assertDoesNotThrow(g);
assertThrows(g_strict);

__proto__ = p;
function g2() {
  this[0] = 42;
}

function g2_strict() {
  'use strict';
  this[0] = 42;
}

assertDoesNotThrow(g2);
assertThrows(g2_strict);
