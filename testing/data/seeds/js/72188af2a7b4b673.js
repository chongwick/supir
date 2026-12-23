async function foo(x) {
  if (x) await 6;

  for (let i = 0; i < 5; i++) {
    await 42;
  }
}

for (let i = 0; i < 50; i++) {
  foo();
}
