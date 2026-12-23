function f0() {
  function f1(a2) {
      if (a2) {
          throw_before_this_function_is_not_defined();
      }
  }
  const v5 = __native_NeverOptimizeFunction(f1);
  let v7 = undefined >>> undefined;
  try {
      f1();
      v7 = 45;
      f1(true);
  } catch(e12) {
      v7 + 3;
  }
  for (let v15 = 0; v15 < 100; v15++) {
  }
}
const v16 = __native_PrepareFunctionForOptimization(f0);
f0();
f0();
