var realm = Realm.create();
var test = Realm.eval(realm,
    "() => { return Realm.global(0) instanceof Object }");
__native_PrepareFunctionForOptimization(test);

assertFalse(test());

// Set the prototype of the current global object to the global object of the
// other realm.
__proto__ = Realm.eval(realm, "this");
assertFalse(test());

test();
test();
__native_OptimizeFunctionOnNextCall(test);
assertEquals(false, test());
