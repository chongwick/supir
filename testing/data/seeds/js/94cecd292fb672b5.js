var ordering = [];
function reset() {
  ordering = [];
}

function assertArrayValues(expected, actual) {
  assertEquals(expected.length, actual.length);
  for (var i = 0; i < expected.length; i++) {
    assertEquals(expected[i], actual[i]);
  }
}

function assertOrdering(expected) {
  __native_PerformMicrotaskCheckpoint();
  assertArrayValues(expected, ordering);
}

function newPromise(id, fn) {
  var r;
  var t = 1;
  var promise = new Promise(function(resolve) {
    r = resolve;
    if (fn) fn();
  });

  var next = promise.then(function(value) {
    ordering.push('p' + id);
    return value;
  });

  return {
    resolve: r,
    then: function(fn) {
      next = next.then(function(value) {
        ordering.push('p' + id + ':' + t++);
        return fn ? fn(value) : value;
      });

      return this;
    }
  };
}

(function PromiseThens() {
  reset();

  var p1 = newPromise(1).then();
  var p2 = newPromise(2).then();

  p1.resolve();
  p2.resolve();

  assertOrdering(['p1', 'p2', 'p1:1', 'p2:1']);
})();
