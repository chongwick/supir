function test() {
  let cases = "";
  for (let i = 0; i < 66000; i++) {
    cases += `case ${i}: `;
  }
  let f = Function('x', `switch(x){${cases} default:0;}`);

  for (let i = 0; i < 5000; i++) {
    if (i == 2000) __native_OptimizeOsr();
    f();
  }
}
__native_PrepareFunctionForOptimization(test);
test();
