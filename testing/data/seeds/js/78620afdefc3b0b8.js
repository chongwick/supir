var value = undefined;
value ??= class {};

assert.sameValue(value.name, "value", "value");
