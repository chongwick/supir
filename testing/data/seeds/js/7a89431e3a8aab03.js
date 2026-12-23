function ToDictionaryMode(x) {
  __native_OptimizeObjectForAddingMultipleProperties(x, 100);
}

var A, B, C;

// The initial bug report was about calling a know function...
A = {};
Object.defineProperty(A, "foo", { value: function() { assertUnreachable(); }});

B = Object.create(A);
Object.defineProperty(B, "foo", { value: function() { return 111; }});

C = Object.create(B);

function bar(x) { return x.foo(); }

__native_PrepareFunctionForOptimization(bar);
assertEquals(111, bar(C));
assertEquals(111, bar(C));
ToDictionaryMode(B);
__native_OptimizeFunctionOnNextCall(bar);
assertEquals(111, bar(C));

// Although this was not in the initial bug report: The same for getters...
A = {};
Object.defineProperty(A, "baz", { get: function() { assertUnreachable(); }});

B = Object.create(A);
Object.defineProperty(B, "baz", { get: function() { return 111; }});

C = Object.create(B);

function boo(x) { return x.baz; }

__native_PrepareFunctionForOptimization(boo);
assertEquals(111, boo(C));
assertEquals(111, boo(C));
ToDictionaryMode(B);
__native_OptimizeFunctionOnNextCall(boo);
assertEquals(111, boo(C));

// And once more for setters...
A = {};
Object.defineProperty(A, "huh", { set: function(x) { assertUnreachable(); }});

B = Object.create(A);
var setterValue;
Object.defineProperty(B, "huh", { set: function(x) { setterValue = x; }});

C = Object.create(B);

function fuu(x) {
  setterValue = 222;
  x.huh = 111;
  return setterValue;
}

__native_PrepareFunctionForOptimization(fuu);
assertEquals(111, fuu(C));
assertEquals(111, fuu(C));
ToDictionaryMode(B);
__native_OptimizeFunctionOnNextCall(fuu);
assertEquals(111, fuu(C));
