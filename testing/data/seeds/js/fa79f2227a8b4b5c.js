const gsab = new SharedArrayBuffer(4,{"maxByteLength":8});
const u16arr = new Uint16Array(gsab);

function foo(obj) {
    obj[1] = 0;
}

function test() {
    const u32arr = new Uint32Array();
    foo(u32arr);
    foo(u16arr);
}

__native_PrepareFunctionForOptimization(test);
__native_PrepareFunctionForOptimization(foo);
test();
__native_OptimizeFunctionOnNextCall(foo);
test();
__native_OptimizeFunctionOnNextCall(test);
test();
