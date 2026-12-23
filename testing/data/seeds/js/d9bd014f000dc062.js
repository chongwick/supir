function foo(arg) {
  let a = 4;
  let c = true;
  try {

    while (true) {
      __native_PrepareFunctionForOptimization(foo);

      if (a++ == arg) __native_OptimizeOsr();

      while (c) {

        let d = 10;
        while (d-- > 8) {
          a++ == arg %OptimizeOsr();
        }

      }
    }

  } catch (e) {}
}

for (var i = 0; i < 13; i++) {
 foo(i);
}
