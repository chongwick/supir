(function TestRegularFunction() {
  function f(a) {
    a.stack = "boom";
  }
  __native_PrepareFunctionForOptimization(f);
  Error.captureStackTrace(f);
  f(f);
})();

(function TestFunctionConstructor() {
  function f(a) {
    a.stack = "boom";
  }
  __native_PrepareFunctionForOptimization(f);
  Error.captureStackTrace(Function);
  f(Function);
})();

(function TestArrowFunction() {
  function f(a) {
    a.stack = "boom";
  }
  __native_PrepareFunctionForOptimization(f);

  const arrow = a => {};

  Error.captureStackTrace(arrow);
  f(arrow);
})();

(function TestClass() {
  function f(a) {
    a.stack = "boom";
  }
  __native_PrepareFunctionForOptimization(f);

  class A {};

  Error.captureStackTrace(A);
  f(A);
})();

(function TestStaticMethod() {
  function f(a) {
    a.stack = "boom";
  }
  __native_PrepareFunctionForOptimization(f);

  class A {
    static m() {}
  };

  Error.captureStackTrace(A.m);
  f(A.m);
})();
