"use strict";

function f(o) {
  return o.x();
};
__native_PrepareFunctionForOptimization(f);
try {
  f({x: 1});
} catch (e) {
}
try {
  f({x: 1});
} catch (e) {
}
__native_OptimizeFunctionOnNextCall(f);
try {
  f({x: 1});
} catch (e) {
}
