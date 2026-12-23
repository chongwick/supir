var value = undefined;
value ??= () => {};

assert.sameValue(value.name, "value", "value");
