function opaque() {}
__native_NeverOptimizeFunction(opaque);

class MyClass extends Uint16Array { }
const glob_obj = new MyClass();

function bar(a, b) {
  opaque(new Uint8Array([ 1, 2, 3, 4 ]));

  b.a = a;

  return {};
}

function foo() {
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
      __native_OptimizeOsr();
    }


    bar(glob_obj, bar(3.5, glob_obj));
  }
}

__native_PrepareFunctionForOptimization(MyClass);
__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo();
