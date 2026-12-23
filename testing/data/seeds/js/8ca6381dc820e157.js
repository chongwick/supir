const floats = new Float64Array(10);
function f(proto) {
  const o = {
      __proto__: proto,
  };
  o.h = 1601;
  o.name;
  [v0, ...rest] = floats;
  return o;
}

__native_PrepareFunctionForOptimization(f);

for (let i = 0; i < 20; ++i) {
  f();
  const o = f({});
  o.h = v0;
}

__native_OptimizeMaglevOnNextCall(f);

f();
