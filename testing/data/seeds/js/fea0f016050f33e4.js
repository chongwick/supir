var str = 'ott';
assertTrue(__native_StringIteratorProtector());
assertEquals(['o', 't', 't'], [...str]);

// This changes the String prototype. No more tests should be run after this in
// the same instance.
str.__proto__[Symbol.iterator] =
    function() {
      return {next : () => ({value : undefined, done : true})};
    };
assertFalse(__native_StringIteratorProtector());
assertEquals([], [...str]);
