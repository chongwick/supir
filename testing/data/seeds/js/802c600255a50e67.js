var str = new String('ott');
assertTrue(__native_StringIteratorProtector());
assertEquals(['o', 't', 't'], [...str]);

function iterator_fn() {
  return {next : () => ({value : undefined, done : true})};
};

str[Symbol.iterator] = iterator_fn;
// This shouldn't invalidate the protector, because it doesn't support String
// objects.
assertTrue(__native_StringIteratorProtector());
assertEquals([], [...str]);


var str2 = new String('ott');
assertEquals(['o', 't', 't'], [...str2]);
// This changes the String prototype. No more tests should be run after this in
// the same instance.
str2.__proto__[Symbol.iterator] = iterator_fn;
assertFalse(__native_StringIteratorProtector());
assertEquals([], [...str2]);
