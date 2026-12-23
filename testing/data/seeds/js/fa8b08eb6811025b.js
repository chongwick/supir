var constructorArgs = new Array(0x10100);
var constructor = function() {};
var target = new Proxy(constructor, {
  construct: function() {
  }
});
var proxy = new Proxy(target, {
  construct: function(newTarget, args) {
    return Reflect.construct(constructor, []);
  }
});
var instance = new proxy();
var instance2 = Reflect.construct(proxy, constructorArgs);
__native_HeapObjectVerify(target);
__native_HeapObjectVerify(proxy);
__native_HeapObjectVerify(instance);
__native_HeapObjectVerify(instance2);
