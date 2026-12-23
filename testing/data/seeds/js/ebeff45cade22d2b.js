const o22 = {
};
let v34 = o22.__proto__;
var b;
function foo() {
  v34 = o22.__proto__;
  b = v34++;
  class C37 {};
}
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();

// Skipped exceptions
var __caught = 0;
class __c_0 {
}
class __c_1 extends __c_0 {
  constructor() {
    try {
      this;
    } catch (e) {}
    try {
      this;
    } catch (e) {
      __caught++;
    }
      super();
  }
}
__native_PrepareFunctionForOptimization(__c_1);
new __c_1();
__native_OptimizeMaglevOnNextCall(__c_1);
new __c_1();
assertEquals(__caught, 2);

// Expressions across exception handlers.
function main() {
    function func() {
      return '' + '<div><div><di';
    }
    try {
      func();
    } catch (e) {}
    /./.test(func());
}
__native_PrepareFunctionForOptimization(main);
main();
__native_OptimizeMaglevOnNextCall(main);
main();

// LoadPolymorphicDoubleField with NaN's.
function foo() {
  var v8 = undefined;
  for (let i = 0; i < 2; i++) {
    class C6 {
    }
    const v9 = new C6();
    ({"__proto__": v8, "a":v2} = v9);
    v8.a = NaN;
  }
}
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();

// GetSecondReturnedValue
function __f_3() {
    with (arguments) {
        assertEquals("[object Arguments]", toString());
    }
}
__native_PrepareFunctionForOptimization(__f_3);
__f_3();
__native_OptimizeMaglevOnNextCall(__f_3);
__f_3();
