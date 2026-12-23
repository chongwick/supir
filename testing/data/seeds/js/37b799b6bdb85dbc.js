function f(x) {
  return ~x;
}

f(42);
assertEquals(~12, f(12.45));
assertEquals(~42, f(42.87));


var a = 1, b = 2, c = 4, d = 8;
function g() {
  return a | (b | (c | d));
}

g();
c = "16";
assertEquals(1 | 2 | 16 | 8, g());


// Test deopt when global function changes.
function h() {
  return g();
}
assertEquals(1 | 2 | 16 | 8, h());
g = function() { return 42; };
assertEquals(42, h());


// Test deopt when map changes.
var obj = {};
obj.g = g;
function k(o) {
  return o.g();
}
__native_PrepareFunctionForOptimization(k);
for (var i = 0; i < 5; i++) k(obj);
__native_OptimizeFunctionOnNextCall(k);
k(obj);
assertEquals(42, k(obj));
assertEquals(87, k({g: function() { return 87; }}));


// Test deopt with assignments to parameters.
function p(x,y) {
  x = 42;
  y = 1;
  y = y << "0";
  return x | y;
}
assertEquals(43, p(0,0));


// Test deopt with literals on the expression stack.
function LiteralToStack(x) {
  return 'lit[' + (x + ']');
}

assertEquals('lit[-87]', LiteralToStack(-87));
assertEquals('lit[0]', LiteralToStack(0));
assertEquals('lit[42]', LiteralToStack(42));


// Test deopt before call.
var str = "abc";
var r;
function CallCharAt(n) { return str.charAt(n); }
__native_PrepareFunctionForOptimization(CallCharAt);
for (var i = 0; i < 5; i++) {
  r = CallCharAt(0);
}
__native_OptimizeFunctionOnNextCall(CallCharAt);
r = CallCharAt(0);
assertEquals("a", r);


// Test of deopt in presence of spilling.
function add4(a,b,c,d) {
  return a+b+c+d;
}
assertEquals(0x40000003, add4(1,1,2,0x3fffffff));
