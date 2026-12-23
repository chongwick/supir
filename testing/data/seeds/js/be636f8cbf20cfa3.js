assertTrue(__native_StringIteratorProtector());

var proto = String.prototype;

String.prototype = {};

assertEquals(proto, String.prototype);
assertTrue(__native_StringIteratorProtector());
