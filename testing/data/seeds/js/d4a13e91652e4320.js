function factory() {
  var x = 1;
  x = 2;
  return function foo() {
    return x;
  }
}

let foo = factory();

__native_PrepareFunctionForOptimization(foo);
assertEquals(2, foo());
assertEquals(2, foo());

__native_OptimizeMaglevOnNextCall(foo);
assertEquals(2, foo());


function nested_factory() {
  var x = 1;
  x = 2;
  return (function() {
    var z = 3;
    return function foo(){
      // Add two values from different contexts to force an
      // LdaImmutableCurrentContextSlot
      return x+z;
    }
  })();
}

foo = nested_factory();

__native_PrepareFunctionForOptimization(foo);
assertEquals(5, foo());
assertEquals(5, foo());

__native_OptimizeMaglevOnNextCall(foo);
assertEquals(5, foo());



function nested_factory_mutable() {
  var x = 1;
  x = 2;
  return (function() {
    var z = 3;
    z = 4;
    return function foo(){
      // Add two values from different contexts to force an
      // LdaImmutableCurrentContextSlot
      return x+z;
    }
  })();
}

foo = nested_factory_mutable();

__native_PrepareFunctionForOptimization(foo);
assertEquals(6, foo());
assertEquals(6, foo());

__native_OptimizeMaglevOnNextCall(foo);
assertEquals(6, foo());



function nested_factory_immutable() {
  var x = 1;
  return (function() {
    var z = 3;
    z = 4;
    return function foo(){
      // Add two values from different contexts to force an
      // LdaImmutableCurrentContextSlot
      return x+z;
    }
  })();
}

foo = nested_factory_immutable();

__native_PrepareFunctionForOptimization(foo);
assertEquals(5, foo());
assertEquals(5, foo());

__native_OptimizeMaglevOnNextCall(foo);
assertEquals(5, foo());
