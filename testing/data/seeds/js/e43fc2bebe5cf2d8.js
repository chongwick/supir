function Bar() {
    this.x = 42;
}
function foo() {
    var x = new Bar();
    x.__defineSetter__( 0, function() { x; });
    gc(); // Clear the feedback map in the Bar access.
}

__native_PrepareFunctionForOptimization(Bar);
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
