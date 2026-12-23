function foo(o) { return {...o}; }

// Warmup the CloneObjectIC with `o.x` being
// a HeapObject field.
var o = {data:null};
__native_PrepareFunctionForOptimization(foo);
foo(o);
foo(o);

// Now update the field representation of o.x
// in-place from HeapObject to Tagged and make
// sure that this is handled properly in the
// fast-path for CloneObjectIC.
o.data = 1;
assertEquals(1, __native_GetProperty(foo(o), "data"));
