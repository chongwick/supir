class C {
  bla() {};
  constructor() { __native_TurbofanStaticAssert(this.bla === bla); }
}
const bla = C.prototype.bla;
function bar(f) { return new f; }
var CC = C;
function foo() { return bar(CC); }

__native_PrepareFunctionForOptimization(C);
__native_PrepareFunctionForOptimization(bla);
__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(bar);

// Make {this.bla} in C megamorphic
new class extends C { constructor() { super(); this.a = 1 } }
new class extends C { constructor() { super(); this.b = 1 } }
new class extends C { constructor() { super(); this.c = 1 } }
new class extends C { constructor() { super(); this.d = 1 } }

foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
