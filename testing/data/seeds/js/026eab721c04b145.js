function* foo(flag) {
  if (flag) yield val;
  let val = 1;
}

for (let i = 0; i < 500; ++i) {
  for (let a of foo()) {}
}

function bar() {
  for (let b of foo(true)) {
    if (b) { assertUnreachable(); }
  }
}

assertThrows(() => bar());
