function bar(x) {
  if (!x) throw new "assertion failure";
}
const N = 1000;
function foo() {
  class C {
    static hello() {
      return 10;
    }
  };
  bar(C.hello() === 10);
}

for (let i = 0; i < N; i++) {
  foo();
}
