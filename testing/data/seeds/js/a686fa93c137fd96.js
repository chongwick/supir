var a = 42;

var obj = {x: 0,
           f: function() { this.x = 7; },
           g: function() { this.x = a | 1; },
           h: function() { this.x = a; }};

var i;
__native_PrepareFunctionForOptimization(obj.f);
for (i = 0; i < 5; i++) { obj.f(); }
__native_OptimizeFunctionOnNextCall(obj.f);
obj.f();
assertEquals(7, obj.x);

__native_PrepareFunctionForOptimization(obj.g);
for (i = 0; i < 5; i++) { obj.g(); }
__native_OptimizeFunctionOnNextCall(obj.g);
obj.g();
assertEquals(43, obj.x);

__native_PrepareFunctionForOptimization(obj.h);
for (i = 0; i < 5; i++) { obj.h(); }
__native_OptimizeFunctionOnNextCall(obj.h);
obj.h();
assertEquals(42, obj.x);
