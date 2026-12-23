function foo() {
  return new Array();
}
var a = foo();
// Transition from smi to double.
a[0] = 1.1;

// Emit a TransitionElementsKindStub which transitions from double to object.
function store(a, x) {
  a[0] = x;
};
__native_PrepareFunctionForOptimization(store);
store([1.1], 'a');
store([1.1], 1.1);
__native_OptimizeFunctionOnNextCall(store);

// Use the TransitionElementsKindStub to transition from double to object.
var b = foo();
b[0] = 1.1;
assertTrue(__native_HasDoubleElements(b));
store(b, 'a');
assertTrue(__native_HasObjectElements(b));
assertOptimized(store);

// Test transitions with polymorphic feedback.
function poly_store(a, x) {
  a[0] = x;
};
__native_PrepareFunctionForOptimization(poly_store);
poly_store([1.1], 'a');
poly_store([1.1], 2.1);
var x = new Array();
x[0] = 1.1;
x.x = 12;
poly_store(x, 'a');
__native_OptimizeFunctionOnNextCall(poly_store);

var c = foo();
c[0] = 1.1;
assertTrue(__native_HasDoubleElements(c));
poly_store(c, 'a');
assertTrue(__native_HasObjectElements(c));
assertOptimized(poly_store);
