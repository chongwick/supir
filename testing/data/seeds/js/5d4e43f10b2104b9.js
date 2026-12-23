function* foo(o) {
  o.x; // No feedback for this load --> will be an unconditional deopt in the
       // Maglev graph. As a result, the while-loop below won't have a forward
       // edge.
  let i = 0;
  while (true) { yield i++; }
}

let gen = foo({ x : 1 });

for (let i = 0; i < 20000; i++) {
  // OSR will eventually kick in.
  assertEquals(i, gen.next().value);
}
