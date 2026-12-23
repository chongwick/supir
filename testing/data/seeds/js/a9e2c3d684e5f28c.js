assertSame('', Function.prototype.name);

var descr = Object.getOwnPropertyDescriptor(Function.prototype, 'name');
assertFalse(descr.enumerable);
assertTrue(descr.configurable);
assertFalse(descr.writable);
assertSame('', descr.value);
