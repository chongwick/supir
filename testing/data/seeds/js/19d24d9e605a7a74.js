function foo() {
  // This will assert that the value initialization was tracked correctly.
  myLet++;
}

for (var i = 0; i < 10; ++i) {
  if (i == 5) {
    __native_BaselineOsr();
  }
}

// This is handled in baseline code.
let myLet = 8;

foo();
