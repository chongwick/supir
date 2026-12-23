let o1 = {y: 0, a: 1};

// These 2 objects will always have the same map. We use two
// of them to make sure we're not embedding the object itself
// as a constant.
let o2_1 = {y: 0, a: 1};
let o2_2 = {y: 0, a: 1};

// An unrelated object just to make the IC polymorphic.
let o3 = {x: 0, y: 0, a: 1};

// Make o1's map deprecated. o2_1 and o2_2 have the same map.
o2_1.a = 3.1415;
o2_2.a = 4.12;

function foo(o) {
  o.y = 2; // Polymorpic property store.
}
__native_PrepareFunctionForOptimization(foo);

// Collect the feedback.
foo(o2_1);
foo(o2_2);
foo(o3);  // Make it polymorphic.
__native_OptimizeMaglevOnNextCall(foo);
foo(o2_1);

assertMaglevved(foo);

// Calling foo with a deprecated map should not deopt.
foo(o1);

assertMaglevved(foo);
