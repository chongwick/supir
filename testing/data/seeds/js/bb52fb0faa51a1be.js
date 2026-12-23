function r(v) {
  return v.f;
}
function h() {}
function y(v) {
  var x = arguments;
  h.apply(r(v), x);
};
__native_PrepareFunctionForOptimization(y);
;
y({f: 3});
y({f: 3});
y({f: 3});

__native_OptimizeFunctionOnNextCall(y);

y({f: 3, u: 4});
