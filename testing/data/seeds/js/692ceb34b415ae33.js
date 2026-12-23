assertTrue(__native_StringIteratorProtector());

const p = ""[Symbol.iterator]().__proto__;
let x = Object.create(p);
x.next = 42;

assertTrue(__native_StringIteratorProtector());
