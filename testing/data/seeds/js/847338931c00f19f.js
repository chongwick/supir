var inner = new Array();
inner.a = {
  x: 1
};
inner[0] = 1.5;
inner.b = {
  x: 2
};
assertTrue(__native_HasDoubleElements(inner));

function foo(o) {
  return o.field.a.x;
};
__native_PrepareFunctionForOptimization(foo);
var outer = {};
outer.field = inner;
foo(outer);
foo(outer);
foo(outer);
__native_OptimizeFunctionOnNextCall(foo);
foo(outer);

// Generalize representation of field "a" of inner object.
var v = {
  get x() {
    return 0x7fffffff;
  }
};
inner.a = v;

gc();

var boom = foo(outer);
print(boom);
assertEquals(0x7fffffff, boom);
