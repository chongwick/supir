function bar(o) {
  let o1 = { x : 42 };
  let o2 = { y : o1 };

  o.y = "abc"; // Polluting `y` field so that Maglev lightweight
               // load-elimination loses track of `o2.y`.

  let v = o2.y;

  o2.y = undefined;

  // At this point, {v} is {o1}, and returning it makes {o1} escape. The
  // CandidateAnalyzer must not wrongly think that {v} is `undefined` (which was
  // just stored to the property offset above).
  return v;
}

__native_PrepareFunctionForOptimization(bar);
assertEquals({x : 42}, bar({}));
assertEquals({x : 42}, bar({}));

__native_OptimizeFunctionOnNextCall(bar);
assertEquals({x : 42}, bar({}));
