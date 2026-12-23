const template = `class Foo { foo(){} }`

// Keep recursively embedding the template inside itself until we stack
// overflow. This should not segfault.
let s = template;
while (true) {
  try {
    eval(s);
  } catch (e) {
    // A stack overflow exception eventually is expected.
    break;
  }
  s = s.replace("foo(){}", `foo(){ ${s} }`);
}
