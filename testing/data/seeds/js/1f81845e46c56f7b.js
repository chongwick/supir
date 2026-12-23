function foo() {
  let explore;
  function bar() {
    (() => { explore; })();
  }
  bar();
  explore = 1;
}
foo();
