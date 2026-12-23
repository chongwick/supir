function foo() {
  try {
    throw "bar";
  } finally {
    return "baz";
  }
}

foo();
print({});
