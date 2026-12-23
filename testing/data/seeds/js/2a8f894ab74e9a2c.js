(function TestDefineIntoInitializedConstField() {
  function H1(a, b) { this.otherProp = a; this.myProp = b;}
  function H2(a, b) { this.otherProp = a; this.myProp = b;}

  const first = {};
  const second = {};
  const holder = new H1(1, first);

  class Base { constructor(o) { return o; } }

  // This function is just used for feeding map information into the optimized function.
  function feedMap(o) {
    return o.otherProp;
  }
  __native_PrepareFunctionForOptimization(feedMap);

  // Warm up with both H1 and H2.
  const dummyH1 = new H1(1, second);
  const dummyH2 = new H2(1, second);
  feedMap(dummyH1);
  feedMap(dummyH2);

  class D extends Base { myProp = (feedMap(this), second); }

  function define(o) {
    new D(o);
  }
  __native_PrepareFunctionForOptimization(D);
  __native_PrepareFunctionForOptimization(define);

  // Warm up define only with H2.
  for (let i = 0; i < 20; i++) {
     define(new H2(1, second));
  }

  __native_OptimizeFunctionOnNextCall(define);
  define(new H2(1, second));
  assertOptimized(define);

  // Assert the good state before we begin the shenanigans.
  assertTrue(__native_HasOwnConstDataProperty(holder, "myProp"));

  // This call should invalidate the constness of 'myProp' in H1.
  define(holder);
  assertSame(second, holder.myProp);
  assertFalse(__native_HasOwnConstDataProperty(holder, "myProp"));
})();

// Same, but the const field has Smi representation.
(function TestDefineIntoInitializedConstFieldSmi() {
  function H1(a, b) { this.otherProp = a; this.myProp = b;}
  function H2(a, b) { this.otherProp = a; this.myProp = b;}

  const first = 10;
  const second = 20;
  const holder = new H1(1, first);

  class Base { constructor(o) { return o; } }

  // This function is just used for feeding map information into the optimized function.
  function feedMap(o) {
    return o.otherProp;
  }
  __native_PrepareFunctionForOptimization(feedMap);

  // Warm up with both H1 and H2.
  const dummyH1 = new H1(1, second);
  const dummyH2 = new H2(1, second);
  feedMap(dummyH1);
  feedMap(dummyH2);

  class D extends Base { myProp = (feedMap(this), second); }

  function define(o) {
    new D(o);
  }
  __native_PrepareFunctionForOptimization(D);
  __native_PrepareFunctionForOptimization(define);

  // Warm up define only with H2.
  for (let i = 0; i < 20; i++) {
     define(new H2(1, second));
  }

  __native_OptimizeFunctionOnNextCall(define);
  define(new H2(1, second));
  assertOptimized(define);

  // Assert the good state before we begin the shenanigans.
  assertTrue(__native_HasOwnConstDataProperty(holder, "myProp"));

  // This call should invalidate the constness of 'myProp' in H1.
  define(holder);
  assertSame(second, holder.myProp);
  assertFalse(__native_HasOwnConstDataProperty(holder, "myProp"));
})();

// Same, but the const field has Double representation.
(function TestDefineIntoInitializedConstFieldDouble() {
  function H1(a, b) { this.otherProp = a; this.myProp = b;}
  function H2(a, b) { this.otherProp = a; this.myProp = b;}

  const first = 1.5;
  const second = 2.5;
  const holder = new H1(1, first);

  class Base { constructor(o) { return o; } }

  // This function is just used for feeding map information into the optimized function.
  function feedMap(o) {
    return o.otherProp;
  }
  __native_PrepareFunctionForOptimization(feedMap);

  // Warm up with both H1 and H2.
  const dummyH1 = new H1(1, second);
  const dummyH2 = new H2(1, second);
  feedMap(dummyH1);
  feedMap(dummyH2);

  class D extends Base { myProp = (feedMap(this), second); }

  function define(o) {
    new D(o);
  }
  __native_PrepareFunctionForOptimization(D);
  __native_PrepareFunctionForOptimization(define);

  // Warm up define only with H2.
  for (let i = 0; i < 20; i++) {
     define(new H2(1, second));
  }

  __native_OptimizeFunctionOnNextCall(define);
  define(new H2(1, second));
  assertOptimized(define);

  // Assert the good state before we begin the shenanigans.
  assertTrue(__native_HasOwnConstDataProperty(holder, "myProp"));

  // This call should invalidate the constness of 'myProp' in H1.
  define(holder);
  assertSame(second, holder.myProp);
  assertFalse(__native_HasOwnConstDataProperty(holder, "myProp"));
})();
