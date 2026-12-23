let cases = [];
for (let i = 0; i < 70000; i++) {
  cases.push(`case ${i}:`);
}
let f = Function('x', `switch(x){${cases.join(' ')} default: 0;}`);

function h(cond) {
  if (cond) {
    f();
  }
}

function g(cond) {
  for (let i = 0; i < 10; i++) {
    h(cond);
  }
}

__native_PrepareFunctionForOptimization(g);
for (let i = 0; i < 20; i++) {
  g(true);
}
__native_OptimizeMaglevOnNextCall(g);
g(true);
