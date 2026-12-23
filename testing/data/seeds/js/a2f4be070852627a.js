function bar(arr) {
    var x = 0;
    arr.forEach(function(el) {
        x = el;
    });
    return x;
}

function foo(array) {
    return bar(array);
}

__native_PrepareFunctionForOptimization(foo);
let array = [,.5,];
foo(array);
foo(array);
__native_OptimizeFunctionOnNextCall(foo);
foo(array);
