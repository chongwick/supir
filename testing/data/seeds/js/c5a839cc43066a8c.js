(function() {
  async function foo() {
    for (let j = 0; j < 1; j++) {
      const x = 2n * 3n;
      for (let k = 0; k < 4; k++) {
        function unused() {}
        x >> 5n;
        for (let i = 0; i < 100; i++) ;
        for (let i = 0; i == 6; i++) await 7;
      }
    }
  }
  __native_PrepareFunctionForOptimization(foo);
  foo();
  foo();
  __native_OptimizeFunctionOnNextCall(foo);
  foo();
})();

(function() {
  async function foo() {
    for (let j = 0; j < 1; j++) {
      const x = 2n * 3n;
      for (let k = 0; k < 4; k++) {
        function unused() {}
        x << 5n;
        for (let i = 0; i < 100; i++) ;
        for (let i = 0; i == 6; i++) await 7;
      }
    }
  }
  __native_PrepareFunctionForOptimization(foo);
  foo();
  foo();
  __native_OptimizeFunctionOnNextCall(foo);
  foo();
})();

(function() {
  async function foo() {
    for (let j = 0; j < 1; j++) {
      const x = 2n * 3n;
      for (let k = 0; k < 4; k++) {
        function unused() {}
        x / 5n;
        for (let i = 0; i < 100; i++) ;
        for (let i = 0; i == 6; i++) await 7;
      }
    }
  }
  __native_PrepareFunctionForOptimization(foo);
  foo();
  foo();
  __native_OptimizeFunctionOnNextCall(foo);
  foo();
})();

(function() {
  async function foo() {
    for (let j = 0; j < 1; j++) {
      const x = 2n * 3n;
      for (let k = 0; k < 4; k++) {
        function unused() {}
        x % 5n;
        for (let i = 0; i < 100; i++) ;
        for (let i = 0; i == 6; i++) await 7;
      }
    }
  }
  __native_PrepareFunctionForOptimization(foo);
  foo();
  foo();
  __native_OptimizeFunctionOnNextCall(foo);
  foo();
})();

(function() {
  async function foo() {
    for (let j = 0; j < 1; j++) {
      const x = 2n * 3n;
      for (let k = 0; k < 4; k++) {
        function unused() {}
        x * 5n;
        for (let i = 0; i < 100; i++) ;
        for (let i = 0; i == 6; i++) await 7;
      }
    }
  }
  __native_PrepareFunctionForOptimization(foo);
  foo();
  foo();
  __native_OptimizeFunctionOnNextCall(foo);
  foo();
})();

(function() {
  async function foo() {
    for (let j = 0; j < 1; j++) {
      const x = 2n * 3n;
      for (let k = 0; k < 4; k++) {
        function unused() {}
        x ^ 5n;
        for (let i = 0; i < 100; i++) ;
        for (let i = 0; i == 6; i++) await 7;
      }
    }
  }
  __native_PrepareFunctionForOptimization(foo);
  foo();
  foo();
  __native_OptimizeFunctionOnNextCall(foo);
  foo();
})();

(function() {
  async function foo() {
    for (let j = 0; j < 1; j++) {
      const x = 2n * 3n;
      for (let k = 0; k < 4; k++) {
        function unused() {}
        x & 5n;
        for (let i = 0; i < 100; i++) ;
        for (let i = 0; i == 6; i++) await 7;
      }
    }
  }
  __native_PrepareFunctionForOptimization(foo);
  foo();
  foo();
  __native_OptimizeFunctionOnNextCall(foo);
  foo();
})();

(function() {
  async function foo() {
    for (let j = 0; j < 1; j++) {
      const x = 2n * 3n;
      for (let k = 0; k < 4; k++) {
        function unused() {}
        x | 5n;
        for (let i = 0; i < 100; i++) ;
        for (let i = 0; i == 6; i++) await 7;
      }
    }
  }
  __native_PrepareFunctionForOptimization(foo);
  foo();
  foo();
  __native_OptimizeFunctionOnNextCall(foo);
  foo();
})();

(function() {
  async function foo() {
    for (let j = 0; j < 1; j++) {
      const x = 2n * 3n;
      for (let k = 0; k < 4; k++) {
        function unused() {}
        x + 5n;
        for (let i = 0; i < 100; i++) ;
        for (let i = 0; i == 6; i++) await 7;
      }
    }
  }
  __native_PrepareFunctionForOptimization(foo);
  foo();
  foo();
  __native_OptimizeFunctionOnNextCall(foo);
  foo();
})();

(function() {
  async function foo() {
    for (let j = 0; j < 1; j++) {
      const x = 2n * 3n;
      for (let k = 0; k < 4; k++) {
        function unused() {}
        x < 5n;
        for (let i = 0; i < 100; i++) ;
        for (let i = 0; i == 6; i++) await 7;
      }
    }
  }
  __native_PrepareFunctionForOptimization(foo);
  foo();
  foo();
  __native_OptimizeFunctionOnNextCall(foo);
  foo();
})();
