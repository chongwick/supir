function test_empty() {
  function foo(o) {
    return { value: o.value };
  }

  __native_PrepareFunctionForOptimization(foo);

  function Base() {
    this.v_ = 5;
  }
  Base.prototype.__defineGetter__("value", function() { return 1; });

  var a = new Base();
  a.a = 1;
  foo(a);

  Base.prototype.__defineGetter__("value", function() { return this.v_; });

  var b = new Base();
  b.b = 1;
  foo(b);

  var d = new Base();
  d.d = 1;
  d.value;

  __native_OptimizeFunctionOnNextCall(foo);

  var o = foo(b);
}


function test_narrow1() {
  function foo(o) {
    return { value: o.value };
  }

  __native_PrepareFunctionForOptimization(foo);

  function Base() {
    this.v_ = 5;
  }
  Base.prototype.__defineGetter__("value", function() { return 1; });

  var a = new Base();
  a.a = 1;
  foo(a);

  Base.prototype.__defineGetter__("value", function() { return this.v_; });

  var b = new Base();
  b.b = 1;
  foo(b);

  var c = new Base();
  c.c = 1;
  foo(c);

  var d = new Base();
  d.d = 1;
  d.value;

  __native_OptimizeFunctionOnNextCall(foo);

  var o = foo(b);
}


function test_narrow2() {
  function foo(o, flag) {
    return { value: o.value(flag) };
  }

  __native_PrepareFunctionForOptimization(foo);

  function Base() {
    this.v_ = 5;
  }
  Base.prototype.value = function(flag) { return flag ? this.v_ : this.v_; };


  var a = new Base();
  a.a = 1;
  foo(a, false);
  foo(a, false);

  var b = new Base();
  b.b = 1;
  foo(b, true);

  var c = new Base();
  c.c = 1;
  foo(c, true);

  var d = new Base();
  d.d = 1;
  d.value(true);

  __native_OptimizeFunctionOnNextCall(foo);

  var o = foo(b);
}

test_empty();
test_narrow1();
test_narrow2();
