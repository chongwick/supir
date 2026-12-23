const vars = Array.from({length: 65530}, (_, i) => `v${i}=0`).join(',');
const f = new Function('a', `if (false) { var ${vars}; } return a + 1;`);

__native_PrepareFunctionForOptimization(f);
__native_OptimizeFunctionOnNextCall(f);
f();
