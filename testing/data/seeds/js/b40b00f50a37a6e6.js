function f() { return this.foo; }

function g() { return f.apply(null, arguments); }
function h() { return f.apply(void 0, arguments); }

var foo = 42;

__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();

__native_PrepareFunctionForOptimization(g);
for (var i = 0; i < 3; i++) assertEquals(42, g());
__native_OptimizeFunctionOnNextCall(g);
assertEquals(42, g());

__native_PrepareFunctionForOptimization(h);
for (var i = 0; i < 3; i++) assertEquals(42, h());
__native_OptimizeFunctionOnNextCall(h);
assertEquals(42, h());

var G1 = 21;
var G2 = 22;

function u() {
 var v = G1 + G2;
 return f.apply(v, arguments);
}

Number.prototype.foo = 42;
delete Number.prototype.foo;

__native_PrepareFunctionForOptimization(u);
for (var i = 0; i < 3; i++) assertEquals(void 0, u());
__native_OptimizeFunctionOnNextCall(u);
assertEquals(void 0, u());
