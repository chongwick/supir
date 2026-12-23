function Foo(a, b) { }
Foo();
var oldArgs = Foo.arguments;
Foo();
var newArgs = Foo.arguments

assertTrue(oldArgs !== newArgs);

// Don't allow arguments to be overwritten.
Foo.arguments = oldArgs;
assertEquals(Foo.arguments, newArgs);

// Don't allow arguments to be deleted.
assertFalse(delete Foo.arguments);
assertEquals(Foo.arguments, newArgs);
