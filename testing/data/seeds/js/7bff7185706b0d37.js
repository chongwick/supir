let b = 0;
([1], [b] = [42]);
assertEquals(42, b);

for (let i = ([1], [b] = [99]); false; ) {}
assertEquals(99, b);

assertThrows(
    () => eval("for (let i = ([{a = 42}.f()], [b] = [1]); false; ) {}"),
    SyntaxError,
    "Invalid shorthand property initializer");
