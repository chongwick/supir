function get1(l, b) {
    return l[1];
}

function with_double(x) {
    var o = {a: [x,x,x]};
    o.a.some_property = 1;
    return get1(o.a);
}

function with_tagged(x) {
    var l = [{}, x,x];
    return get1(l);
}

__native_PrepareFunctionForOptimization(with_double);
with_double(.5);
with_tagged({});
with_double(.6);
with_tagged(null);
with_double(.5);
with_tagged({});
__native_OptimizeFunctionOnNextCall(with_double);
with_double(.7);
