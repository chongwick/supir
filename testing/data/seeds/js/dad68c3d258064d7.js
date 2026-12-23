class Baz {
  set #p(x) {
  }
}

class Bar extends Baz {}
class Foo extends Bar {
  constructor(...x) {
    super(1, ...x, 2);
  }
};

__native_PrepareFunctionForOptimization(Foo);
new Foo();

__native_OptimizeFunctionOnNextCall(Foo);
new Foo();
