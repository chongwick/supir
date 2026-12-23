let cases = "";
for (let i = 0; i < 66000; i++) {
  cases += `case ${i}: `;
}
const g = Function(`switch(x){${cases} default:0;}`);

function f() {
  let r = 0;
  for (let i = 0; i < 3; i++) {
    try { r = g(); } catch (e) {}
  }
  return r;
}

__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
