{
  let x = 1;
  class Outer {
    static {
      () => this;
      function foo() {
        class Inner {
          [arguments] = x();
        }
        new Inner();
      }
      assertThrows(foo, TypeError, "x is not a function");
    }
  }
}

// 2. Computed property key using 'await / 1' inside a contextless async
// function where 'await / 1... /g' is an AwaitExpression of a RegExp literal.
{
  let x = 1;
  async function inner() {
    class C {
      [await / 1]() { [[a] + 1 /g] = { a: x() }
    }
    new C();
  }
  let error;
  inner().catch(e => { error = e; });
  __native_PerformMicrotaskCheckpoint();
  assertInstanceof(error, TypeError);
  assertMatches(/x is not a function/, error.message);
}

// 3. Computed property key using 'yield' inside a contextless generator
// function.
{
  let x = 1;
  function* gen() {
    class C {
      [yield 1] = x();
    }
    return C;
  }
  let iter = gen();
  assertEquals({ value: 1, done: false }, iter.next());
  let C = iter.next("prop").value;
  assertThrows(() => new C(), TypeError, "x is not a function");
}

// 4. Computed property key using 'await / 1' as division inside a contextless
// synchronous function nested inside an async function that allocates a
// context.
{
  var await = 2;
  async function outer() {
    let x = 1;
    function sync_inner() {
      class C {
        [await / 1] = x();
      }
      new C();
    }
    sync_inner();
  }
  let error;
  outer().catch(e => { error = e; });
  __native_PerformMicrotaskCheckpoint();
  assertInstanceof(error, TypeError);
  assertMatches(/x is not a function/, error.message);
}
