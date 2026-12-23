var expect_interpreted = true;

function C() {
  this.a = 1;
  assertEquals(expect_interpreted, __native_IsBeingInterpreted());
  if (!__native_IsDictPrototypesEnabled()) {
    // TODO(v8:11457) If v8_dict_prototypes is enabled, then the prototype of
    // |this| in D() is a dictionary mode object, and we cannot inline the
    // storing of this.x, yet.
    __native_TurbofanStaticAssert(this.x == 42);
  }
};

function D() {
  this.x = 42;
  C.call(this);
};

function E() {
  D.call(this);
}

function F() {
  E.call(this);
};

function G() {
  F.call(this);
};

function foo() {
  new D;
}

__native_PrepareFunctionForOptimization(C);
__native_PrepareFunctionForOptimization(D);
__native_PrepareFunctionForOptimization(E);
__native_PrepareFunctionForOptimization(F);
__native_PrepareFunctionForOptimization(G);
__native_PrepareFunctionForOptimization(foo);

// Make 'this.x' access in C megamorhpic.
var c = new C;
var d = new D;
var e = new E;
var f = new F;
var g = new G;

foo();
foo();
expect_interpreted = false;
__native_OptimizeFunctionOnNextCall(foo);
foo();
