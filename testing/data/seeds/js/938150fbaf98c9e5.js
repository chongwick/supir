function SharedLazyArguments() {
  return arguments === arguments;
}

assertTrue(SharedLazyArguments());


// Make sure that accessing arguments doesn't clobber any
// local variables called arguments.
function ArgumentsOverride(x) {
  var arguments = 42;
  x = x ? x : 0;
  return x + arguments;
}

assertEquals(42, ArgumentsOverride());
assertEquals(43, ArgumentsOverride(1));
assertEquals(44, ArgumentsOverride(2,3));
