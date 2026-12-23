var g = 0;
g = function() {}

function f() {
  var r = /[abc]/i;  // Optimized out.
  g(r);
}

__native_PrepareFunctionForOptimization(f);
f(); f(); __native_OptimizeFunctionOnNextCall(f);  // Warm-up.

var re;
g = function(r) { re = r; }
f();  // Lazy deopt is forced here.

assertNotEquals(undefined, re);
assertEquals("[abc]", re.source);
assertEquals("i", re.flags);
assertEquals(0, re.lastIndex);
assertArrayEquals(["a"], re.exec("a"));
assertArrayEquals(["A"], re.exec("A"));
assertNull(re.exec("d"));
