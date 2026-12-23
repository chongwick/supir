function foo(bar) {
  return bar.func();
}
class Bar {
  func() {}
}
Bar.prototype.__proto__ = new Proxy(Bar.prototype.__proto__, {
  get() {;
    return "42";
  }
});
__native_PrepareFunctionForOptimization(foo);
foo(new Bar());
foo(new Bar());
__native_OptimizeMaglevOnNextCall(foo);
foo(new Bar());

function foo_primitive(s) {
  return s.substring();
}
String.prototype.__proto__ = new Proxy(String.prototype.__proto__, {
  get() {;
    return "42";
  }
});
__native_PrepareFunctionForOptimization(foo_primitive);
foo_primitive("");
foo_primitive("");
__native_OptimizeMaglevOnNextCall(foo_primitive);
foo_primitive("");
