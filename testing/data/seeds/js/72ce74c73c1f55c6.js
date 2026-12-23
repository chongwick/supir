const o = { abc : 0x80000000 };
o.abc = 127; // Making AnyTagged repr.

function foo() {
  for (let i = 0; i < 5; i++) {

    function bar(arg) {
      try {
        (arg ?? o).abc;
      } catch (e) {}

      const ret = {};
      ret.weeks = ret;
      return ret;
    }

    bar(bar());
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
