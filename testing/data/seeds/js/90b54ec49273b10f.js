const actual = [];

function createIterator() {
  return {
    [Symbol.iterator]() { return this; },

    return() {
      return { value: Promise.resolve(1), done: true};
    }
  };
}

actual.push("start");
iter = __native_CreateAsyncFromSyncIterator(createIterator());

Promise.resolve(0)
  .then(() => actual.push("tick 1"))
  .then(() => actual.push("tick 2"))
  .then(() => actual.push("tick 3"))
  .then(() => actual.push("tick 4"))
  .then(() => actual.push("tick 5"));

let p = iter.return();
p.then(_ => { actual.push("done"); } );

__native_PerformMicrotaskCheckpoint();
assertSame("start,tick 1,tick 2,done,tick 3,tick 4,tick 5", actual.join(","))
