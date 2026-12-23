function Hest() {}
function Svin() {}

Svin.prototype.two = function() { /* xxxxxxx */ o.three(); }

Hest.prototype.one = function(x) { x.two(); }

Hest.prototype.three = function() { if (v == 42) throw new Error("urg"); }

var o = new Hest();
var s = new Svin();
var v = 0;

__native_PrepareFunctionForOptimization(Hest.prototype.one);
for (var i = 0; i < 5; i++) {
  o.one(s);
}
__native_OptimizeFunctionOnNextCall(Hest.prototype.one);
o.one(s);
__native_PrepareFunctionForOptimization(Hest.prototype.three);
for (var i = 0; i < 5; i++) {
  o.one(s);
}
__native_OptimizeFunctionOnNextCall(Hest.prototype.three);
o.one(s);

v = 42;

try {
  o.one(s);
} catch (e) {
  var stack = e.stack.toString();
  var p3 = stack.indexOf("at Hest.three");
  var p2 = stack.indexOf("at Svin.two");
  var p1 = stack.indexOf("at Hest.one");
  assertTrue(p3 != -1);
  assertTrue(p2 != -1);
  assertTrue(p1 != -1);
  assertTrue(p3 < p2);
  assertTrue(p2 < p1);
  assertTrue(stack.indexOf("38:56") != -1);
  assertTrue(stack.indexOf("34:51") != -1);
  assertTrue(stack.indexOf("36:38") != -1);
  assertTrue(stack.indexOf("60:5") != -1);
}
