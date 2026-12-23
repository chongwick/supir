assertThrows('(function*() { yield* 10 })().next()', TypeError);
assertThrows('(function*() { yield* {} })().next()', TypeError);
assertThrows('(function*() { yield* undefined })().next()', TypeError);
