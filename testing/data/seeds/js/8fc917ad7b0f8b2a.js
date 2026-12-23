var bar = 0;

function baz() { return this; }

function foo() {
  bar += 1;
  if (bar === 2) throw new baz();
}

foo();
